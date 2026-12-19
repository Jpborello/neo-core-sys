import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/admin/api/route.ts";

test("Auth verifica el rol y nunca devuelve refresh_token ni la clave de servicio", async (t) => {
  process.env.SUPABASE_URL = "https://example.invalid";
  process.env.SUPABASE_PUBLISHABLE_KEY = "public-demo";
  const send = (input, auth = "") =>
    POST(
      new Request("http://localhost/admin/api", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: auth },
        body: JSON.stringify(input),
      }),
    );
  const login = {
    action: "login",
    email: "admin@example.invalid",
    password: "fake",
  };
  let allowed = false;
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push({ url, ...options });
    assert.equal(options.headers.apikey, "public-demo");
    if (url.includes("/token?"))
      return Response.json({ access_token: "demo", refresh_token: "private" });
    assert.equal(options.headers.Authorization, "Bearer demo");
    if (!allowed) return Response.json({}, { status: 403 });
    if (url.includes("/logout")) return new Response(null, { status: 204 });
    const { payload } = JSON.parse(options.body);
    return Response.json(
      payload.action === "create" ? { slug: payload.slug } : [],
    );
  });
  const create = { action: "create", name: "Demo", slug: "demo" };
  assert.equal((await send(create)).status, 401);
  assert.equal(calls.length, 0);
  assert.equal((await send(login)).status, 403);
  allowed = true;
  assert.deepEqual(await (await send(login)).json(), {
    token: "demo",
    companies: [],
  });
  assert.equal(calls.at(-1).body.includes("fake"), false);
  assert.deepEqual(await (await send(create, "Bearer demo")).json(), {
    slug: "demo",
  });
  for (const model of [undefined, null, "  ", "otro/modelo"]) {
    await send({ action: "bot", model }, "Bearer demo");
    assert.equal(
      JSON.parse(calls.at(-1).body).payload.model,
      model?.trim() || "deepseek/deepseek-v4-flash-0731",
    );
  }
  assert.equal((await send({ action: "logout" }, "Bearer demo")).status, 200);
  assert.ok(calls.at(-1).url.endsWith("/logout?scope=local"));
});
