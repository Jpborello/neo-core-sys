import test from "node:test";
import assert from "node:assert/strict";
import { clientForIds, idsInPayload } from "../src/lib/whatsappHub.ts";

const entry = (id, ...phones) => ({
  id,
  changes: phones.map(phone_number_id => ({ value: { metadata: { phone_number_id } } })),
});

test("solo admite lotes con el mismo número y cuenta", () => {
  assert.deepEqual(idsInPayload({ entry: [entry("1", "11", "11")] }), { wabaId: "1", phoneNumberId: "11" });
  for (const batch of [
    [entry("1", "11", "22")], [entry("1", "11"), entry("2", "11")],
    [entry("1", undefined)], [entry("1", "11"), null], [],
  ]) assert.deepEqual(idsInPayload({ entry: batch }), {});
});

test("dos empresas simuladas y rechazo de destinos ambiguos o sin webhook", async t => {
  const tenants = new Map([["11:1", "a"], ["22:2", "b"], ["33:3", "neo-core-sys"], ["44:4", "sin-url"]]);
  t.mock.method(globalThis, "fetch", async path => {
    const params = new URL(path, "https://example.invalid").searchParams;
    assert.equal(params.get("status"), "eq.ok");
    assert.equal(params.get("wa_clients.active"), "eq.true");
    assert.match(params.get("select"), /wa_clients!inner/);
    const phone = params.get("phone_number_id").slice(3);
    const slug = tenants.get(phone + ":" + params.get("waba_id").slice(3));
    const webhook_url = ["a", "b"].includes(slug) ? "https://" + slug + ".invalid" : null;
    const row = { wa_clients: { slug, webhook_url } };
    return Response.json(phone === "55" ? [row, row] : slug ? [row] : []);
  });
  for (const [phone, account, expected] of [["11","1","a"], ["22","2","b"], ["33","3","neo-core-sys"]])
    assert.equal((await clientForIds(phone, account)).slug, expected);
  for (const pair of [["11","2"], ["44","4"], ["55","5"], [undefined,"1"], ["99","9"]])
    assert.equal(await clientForIds(...pair), null);
});
