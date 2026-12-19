import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
registerHooks({
  resolve(name, context, next) {
    if (name.startsWith("@/"))
      name = new URL(
        "../src/" + name.slice(2) + (name.endsWith(".mjs") ? "" : ".ts"),
        import.meta.url,
      ).href;
    return next(name, context);
  },
});
const { liveProfile, controlConfig } = await import(
  "../src/lib/whatsappControl.ts"
);
const { POST } = await import("../src/app/admin/api/route.ts");
const client = "00000000-0000-0000-0000-000000000001";
const assistant = "00000000-0000-0000-0000-000000000002";
const controlKey = "x".repeat(40),
  profileKey = "y".repeat(40);
const origin = "https://store.invalid";
process.env.NEO_CONTROL_00000000000000000000000000000001 = JSON.stringify({
  origin,
  controlKey,
  profileKey,
});
process.env.SUPABASE_URL = "https://db.invalid";
process.env.SUPABASE_PUBLISHABLE_KEY = "demo";

test("el perfil exige la clave de lectura, el número y un asistente de la misma empresa", async (t) => {
  const input = { client, assistant, phone: "11" };
  const calls = [];
  let disabled = false;
  t.mock.method(globalThis, "fetch", async (path) => {
    calls.push(path);
    const url = new URL(path);
    assert.equal(url.searchParams.get("client_id"), "eq." + client);
    if (path.includes("wa_connections")) {
      assert.equal(url.searchParams.get("status"), "eq.ok");
      return Response.json(
        url.searchParams.get("phone_number_id") === "eq.11"
          ? [{ wa_clients: { name: "Local", webhook_url: origin + "/hook" } }]
          : [],
      );
    }
    assert.equal(url.searchParams.get("enabled"), "eq.true");
    if (path.includes("ai_assistants")) {
      assert.equal(url.searchParams.get("id"), "eq." + assistant);
      return Response.json(
        disabled
          ? []
          : [{ name: "Demo", instructions: "Breve", model: "test/model" }],
      );
    }
    return Response.json([]);
  });
  assert.equal(controlConfig(assistant), null);
  assert.equal(await liveProfile(input, "Bearer " + controlKey), null);
  assert.equal(calls.length, 0);
  const auth = "Bearer " + profileKey;
  assert.equal(await liveProfile({ ...input, phone: "22" }, auth), null);
  assert.equal((await liveProfile(input, auth)).model, "test/model");
  disabled = true;
  assert.equal(await liveProfile(input, auth), null);
});

test("solo el administrador puede cambiar el estado y el navegador no elige el destino", async (t) => {
  const send = (token) =>
    POST(
      new Request("http://localhost/admin/api", {
        method: "POST",
        headers: {
          authorization: "Bearer " + token,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          action: "control",
          client,
          mode: "paused",
          origin: "https://wrong.invalid",
        }),
      }),
    );
  let writes = 0;
  t.mock.method(globalThis, "fetch", async (path, opts) => {
    if (path.includes("neo_admin_store"))
      return Response.json(
        {},
        { status: opts.headers.Authorization === "Bearer admin" ? 200 : 403 },
      );
    assert.equal(path, origin + "/api/neo/control");
    assert.equal(opts.headers.Authorization, "Bearer " + controlKey);
    assert.equal(opts.redirect, "error");
    writes++;
    return Response.json({ mode: "paused", controlKey });
  });
  assert.equal((await send("other")).status, 403);
  assert.equal(writes, 0);
  assert.deepEqual(await (await send("admin")).json(), {
    configured: true,
    mode: "paused",
  });
  assert.equal(writes, 1);
});
