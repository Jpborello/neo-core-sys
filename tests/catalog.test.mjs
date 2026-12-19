import test from "node:test";
import assert from "node:assert/strict";
import {
  storeFor,
  readCatalog,
  searchCatalog,
  catalogPrompt,
} from "../src/lib/neoStore.ts";
const origin = "https://tienda.invalid";
const items = [
  {
    name: "Zapatillas urbanas",
    brand: "Demo",
    category: "Calzado",
    transfer: 200,
    cash: 190,
    slug: "urbana",
    variants: [
      { color: "Blanco", size: "38", available: true },
      { color: "Negro", size: "39", available: true },
    ],
  },
];
test("no mezcla color y talle y respeta talles cortos", () => {
  const hits = searchCatalog(items, origin, "¿Tenés zapatillas blancas en 38?");
  assert.equal(hits[0].variants.length, 1);
  assert.equal(
    searchCatalog(items, origin, "zapatillas", "39", "Blanco").length,
    0,
  );
  assert.equal(searchCatalog(items, origin, "zapatillas en M").length, 0);
  assert.equal(searchCatalog(items, origin, "XL").length, 0);
  assert.ok(!catalogPrompt(hits).includes("Negro"));
});
test("credenciales por empresa, sin redirecciones ni datos del chat", async (t) => {
  const id = "00000000-0000-0000-0000-000000000001";
  const token = "x".repeat(40);
  process.env.NEO_STORE_00000000000000000000000000000001 = JSON.stringify({
    origin,
    token,
  });
  assert.equal(storeFor(id.slice(0, -1) + "2"), null);
  t.mock.method(globalThis, "fetch", async (url, opts) => {
    assert.equal(url, origin + "/api/neo/catalog?page=0");
    assert.equal(opts.redirect, "error");
    assert.equal(opts.headers.Authorization, "Bearer " + token);
    return Response.json({ version: 1, currency: "ARS", more: false, items });
  });
  assert.deepEqual(await readCatalog(storeFor(id)), items);
});
