import { registerHooks } from "node:module";
import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../src/app/admin/api/route.ts";
registerHooks({
  resolve(name, context, next) {
    return next(
      name.startsWith("@/")
        ? new URL("../src/" + name.slice(2) + ".ts", import.meta.url).href
        : name,
      context,
    );
  },
});

test("laboratorio aislado, autorización, costo cero y costo ausente", async (t) => {
  Object.assign(process.env, {
    SUPABASE_URL: "https://db.invalid",
    SUPABASE_PUBLISHABLE_KEY: "demo",
    OPENROUTER_API_KEY: "demo",
  });
  const calls = [],
    rows = [],
    prompts = [];
  let fail = false;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push(url);
    const body = JSON.parse(options.body);
    if (url.endsWith("/neo_admin_lab")) {
      if (options.headers.Authorization !== "Bearer admin")
        return Response.json({}, { status: 403 });
      if (body.operation === "context")
        return Response.json({
          name: "Empresa " + body.company,
          docs: [{ title: "Catálogo", content: "Producto " + body.company }],
        });
      rows.push(body);
      return Response.json({}, { status: fail ? 500 : 200 });
    }
    if (url === "https://openrouter.ai/api/v1/chat/completions") {
      prompts.push(body);
      return Response.json({
        id: "gen-" + prompts.length,
        model: "real",
        choices: [{ message: { content: "Respuesta" } }],
        usage: {
          prompt_tokens: 24,
          completion_tokens: 3,
          cost: fail ? undefined : 0,
        },
      });
    }
    throw Error("Destino inesperado");
  });
  const send = (client, key = "admin", role = "user") =>
    POST(
      new Request("http://localhost/admin/api", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: "Bearer " + key,
        },
        body: JSON.stringify({
          action: "lab",
          client,
          name: "Ana",
          model: "demo-model",
          instructions: "Responde breve",
          messages: [{ role, content: "Prueba privada" }],
        }),
      }),
    );
  assert.equal((await send("A", "no")).status, 403);
  assert.equal((await send("A", "admin", "system")).status, 400);
  assert.equal(prompts.length, 0);
  const a = await (await send("A")).json();
  assert.equal(a.saved, true);
  assert.equal(a.usage.cost_usd, 0);
  fail = true;
  const b = await (await send("B")).json();
  assert.equal(b.answer, "Respuesta");
  assert.equal(b.saved, false);
  assert.equal(b.usage.cost_usd, null);
  assert.equal(rows[0].usage_data.input_tokens, 24);
  assert.deepEqual(
    rows.map((r) => r.company),
    ["A", "B"],
  );
  assert.ok(!JSON.stringify(rows).includes("Prueba privada"));
  assert.match(prompts[0].messages[0].content, /Producto A/);
  assert.doesNotMatch(prompts[1].messages[0].content, /Producto A|Neo Core/);
  assert.equal(calls.length, 7);
});
