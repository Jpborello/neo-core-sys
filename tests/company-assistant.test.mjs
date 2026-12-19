import { registerHooks } from "node:module";
import test from "node:test";
import assert from "node:assert/strict";

registerHooks({
  resolve(name, context, next) {
    return next(name.startsWith("@/") ? new URL("../src/" + name.slice(2) + ".ts", import.meta.url).href : name, context);
  },
});
const { handleNeoWebhook } = await import("../src/lib/neoWhatsappBot.ts");
const { encrypt, clientForIds, connectClient } = await import("../src/lib/whatsappHub.ts");

test("dos empresas, mismo contacto, reintento y pausa durante la generación", async t => {
  Object.assign(process.env, {
    WA_COMPANY_ASSISTANTS: "true", SUPABASE_URL: "https://db.invalid",
    HUB_ENCRYPTION_KEY: "demo", OPENROUTER_API_KEY: "demo",
    TELEGRAM_BOT_TOKEN: "demo", TELEGRAM_CHAT_ID: "demo",
  });
  t.mock.method(globalThis, "setTimeout", fn => queueMicrotask(fn));
  const rows = [], sent = [], prompts = [], unexpected = [];
  let paused = false;
  const json = data => Response.json(data);
  t.mock.method(globalThis, "fetch", async (path, init) => {
    const url = new URL(path);
    const eq = key => url.searchParams.get(key)?.slice(3);
    const phone = eq("phone_number_id");
    const id = eq("client_id");
    const body = init.body && JSON.parse(init.body);
    switch (url.pathname.split("/").pop()) {
      case "wa_connections":
        if (!id) return json([{wa_clients:{id:phone, slug:"demo"+phone, name:"Demo"+phone}}]);
        return json(id === phone ? [{token_enc:encrypt(id)}] : []);
      case "wa_messages":
        if (!body) return json(rows.filter(r => r.phone_number_id === phone && r.chat === eq("chat")).reverse());
        if (rows.some(r => r.wa_id === body.wa_id)) return json([]);
        rows.push(body);
        return json([body]);
      case "conversations": return json(paused ? [{status:"human"}] : []);
      case "ai_assistants": return json([{id, name:"Bot"+id, instructions:"Regla"+id, model:"model"+id}]);
      case "knowledge_base": return json([{title:"Datos", content:"Producto"+id}]);
      case "completions":
        prompts.push(body);
        if (prompts.length === 3) paused = true;
        return json({choices:[{message:{content:body.model}}]});
      case "messages":
        if (body.text) sent.push([url.pathname.split("/").at(-2), body.text.body]);
        return json({messages:[{id:"out"+sent.length}]});
      default: unexpected.push(url.hostname); throw Error("Destino inesperado");
    }
  });
  async function incoming(phone, id) {
    const client = await clientForIds(phone, "100");
    const value = {metadata:{phone_number_id:phone}, messages:[{from:"999",id,type:"text",text:{body:"Consulta"+phone}}]};
    await handleNeoWebhook({entry:[{changes:[{field:"messages",value}]}]}, client);
  }
  await incoming("11","a");
  await incoming("11","a");
  await incoming("22","b");
  await incoming("22","c");
  await incoming("22","d");
  assert.deepEqual(unexpected, []);
  assert.deepEqual(sent, [["11","model11"],["22","model22"]]);
  assert.equal(prompts.length,3);
  for (const {messages,model} of prompts) {
    const id = model.slice(-2);
    assert.ok(messages[0].content.includes("Producto"+id));
    assert.doesNotMatch(JSON.stringify(messages), /Neo Core|Telegram/i);
    assert.ok(!JSON.stringify(messages).includes(id === "11" ? "22" : "11"));
  }
});

test("rechaza un número ajeno antes de suscribir o entregar el token", async t => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async path => {
    calls.push(path.split("?")[0].split("/").pop());
    return Response.json([{access_token:"demo"}, {data:[{id:"11"}]}, [{client_id:"otra"}]][calls.length-1]);
  });
  await assert.rejects(connectClient({id:"demo"}, {code:"demo",wabaId:"1",phoneNumberId:"11"}), /otra empresa/);
  assert.deepEqual(calls, ["access_token","phone_numbers","wa_connections"]);
});
