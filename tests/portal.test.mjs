import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../src/app/panel/api/route.ts";
test("portal de clientes: la sesión elige la empresa, sin selección ni acciones de admin", async (t) => {
  process.env.SUPABASE_URL = "https://test.invalid";
  process.env.SUPABASE_PUBLISHABLE_KEY = "demo";
  const calls = [];
  const send = (body, token = "session") =>
    POST(
      new Request("http://localhost/panel/api", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: token ? "Bearer " + token : "",
        },
        body: JSON.stringify(body),
      }),
    );
  t.mock.method(globalThis, "fetch", async (url, opts) => {
    const data = JSON.parse(opts.body);
    calls.push(data);
    if (url.includes("/auth/v1/token"))
      return Response.json({
        access_token: "session",
        refresh_token: "private",
      });
    assert.ok(url.endsWith("/rpc/neo_owner_portal"));
    if (opts.headers.Authorization !== "Bearer session")
      return Response.json({}, { status: 403 });
    return Response.json({
      id: "self",
      name: "Demo",
      bots: [],
      catalog: false,
      lines: [],
    });
  });
  assert.equal((await send({ action: "profile" }, "")).status, 401);
  for (const input of [
    { action: "create" },
    { action: "bot" },
    { action: "usage" },
    { action: "list" },
    { action: "profile", client: "other" },
    { action: "control", company: "other" },
    { action: "store", client_id: "other" },
  ])
    assert.equal((await send(input)).status, 403);
  assert.equal(calls.length, 0);
  const session = await (
    await send({ action: "login", username: "Demo_User", password: "fake" }, "")
  ).json();
  assert.equal(calls[0].email, "demo_user@clientes.neo.invalid");
  assert.equal(session.profile.id, "self");
  assert.equal(session.refresh_token, undefined);
  assert.equal((await send({ action: "profile" }, "wrong")).status, 403);
  await send({
    action: "instructions",
    id: "bot",
    instructions: "hola",
    enabled: true,
    model: "another",
  });
  assert.deepEqual(calls.at(-1), {
    operation: "instructions",
    bot: "bot",
    guidance: "hola",
  });
  assert.equal(
    (await send({ action: "store", operation: "enable" })).status,
    403,
  );
});
