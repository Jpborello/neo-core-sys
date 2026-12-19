import { askConfiguredAssistant, askNeoAssistant, type ChatMessage, type Usage, WHATSAPP_EXTRA } from "@/lib/neoAssistant";
import { companyProfile } from "@/lib/companyAssistant";
import { sendTelegramNotification } from "@/lib/telegram";
import { connectionToken, db, graph, type HubClient } from "@/lib/whatsappHub";

// Asistente propio de Neo Core Sys en WhatsApp (los números de la central que no van a ninguna tienda).
// Responde las consultas con el mismo asistente de la web. Si alguien del equipo contesta a mano
// desde el celular, el asistente se corre de ese chat por unas horas.

const PAUSE_HOURS = 12; // después de una respuesta a mano
const STALE_MS = 30 * 60 * 1000; // lo que llega muy atrasado no se contesta
const DEBOUNCE_MS = 4000; // junta varios mensajes seguidos en una sola respuesta

type WaText = { body?: string };
type WaMessage = { from?: string; to?: string; id?: string; timestamp?: string; type?: string; text?: WaText };
type WaValue = {
  metadata?: { phone_number_id?: string };
  contacts?: { profile?: { name?: string }; wa_id?: string }[];
  messages?: WaMessage[];
  message_echoes?: WaMessage[];
};
type WaPayload = { entry?: { changes?: { field?: string; value?: WaValue }[] }[] };

type Row = { role: "user" | "assistant" | "human"; content: string; wa_id: string | null; created_at: string };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Guarda un mensaje; devuelve false si ya estaba (Meta a veces repite avisos). */
async function save(phoneNumberId: string, chat: string, role: Row["role"], content: string, waId: string | null) {
  const rows = await db<unknown[]>("wa_messages?on_conflict=wa_id", {
    method: "POST",
    prefer: "resolution=ignore-duplicates,return=representation",
    body: { phone_number_id: phoneNumberId, chat, role, content: content.slice(0, 4000), wa_id: waId },
  });
  return Array.isArray(rows) && rows.length > 0;
}

async function history(phoneNumberId: string, chat: string, limit = 12) {
  const rows = await db<Row[]>(
    `wa_messages?select=role,content,wa_id,created_at&phone_number_id=eq.${phoneNumberId}&chat=eq.${chat}&order=created_at.desc&limit=${limit}`
  );
  return rows.reverse();
}

function textOf(m: WaMessage) {
  if (m.type === "text") return (m.text?.body || "").trim();
  return "";
}

export async function handleNeoWebhook(payload: unknown, client: HubClient) {
  for (const entry of (payload as WaPayload)?.entry || []) {
    for (const change of entry.changes || []) {
      const value = change.value;
      const phoneNumberId = value?.metadata?.phone_number_id;
      if (!value || !phoneNumberId || !/^\d+$/.test(phoneNumberId)) continue;

      // Lo que escribió alguien del equipo desde la app del celular
      if (change.field === "smb_message_echoes") {
        for (const echo of value.message_echoes || []) {
          const chat = String(echo.to || "").replace(/\D/g, "");
          if (!chat || !echo.id) continue;
          await sleep(3000); // si fuera el eco de una respuesta del asistente, su id ya quedó guardado
          await save(phoneNumberId, chat, "human", textOf(echo) || `[${echo.type || "mensaje"}]`, echo.id).catch((err) =>
            console.error("[neo-whatsapp] no se pudo guardar el mensaje del equipo:", err)
          );
        }
        continue;
      }

      if (change.field !== "messages") continue;
      const name = value.contacts?.[0]?.profile?.name || "";
      for (const message of value.messages || []) {
        try {
          await handleIncoming(phoneNumberId, message, name, client);
        } catch (err) {
          console.error("[neo-whatsapp] no se pudo contestar:", err);
        }
      }
    }
  }
}

async function handleIncoming(phoneNumberId: string, message: WaMessage, name: string, client: HubClient) {
  const chat = String(message.from || "").replace(/\D/g, "");
  if (!chat || !message.id) return;
  const sentAt = Number(message.timestamp) * 1000;
  if (sentAt && Date.now() - sentAt > STALE_MS) return;

  const text = textOf(message);
  const content = text || `[mandó ${message.type === "audio" ? "un audio" : "una foto o archivo"}]`;
  if (!(await save(phoneNumberId, chat, "user", content, message.id))) return; // repetido

  const own = client.slug === "neo-core-sys";
  if (own) sendTelegramNotification(
    `💬 <b>NUEVO MENSAJE EN EL WHATSAPP DE NEO</b>\n\n👤 <b>${escapeHtml(name || "Sin nombre")}</b> (+${chat})\n<i>"${escapeHtml(content.slice(0, 500))}"</i>\n\n📲 <a href="https://wa.me/${chat}">Abrir el chat</a>`
  ).catch(() => {});

  await sleep(DEBOUNCE_MS);
  const rows = await history(phoneNumberId, chat);
  const lastUser = [...rows].reverse().find((r) => r.role === "user");
  if (lastUser && lastUser.wa_id !== message.id) return; // llegó otro mensaje: contesta ese

  // Si alguien del equipo contestó a mano hace poco, el asistente no se mete
  const lastHuman = [...rows].reverse().find((r) => r.role === "human");
  if (lastHuman && Date.now() - new Date(lastHuman.created_at).getTime() < PAUSE_HOURS * 3600 * 1000) return;

  const profile = own ? null : await companyProfile(client, phoneNumberId, chat);
  if (!own && !profile) return;
  const token = await connectionToken(phoneNumberId, client.id);
  if (!token) {
    console.error("[neo-whatsapp] número sin conexión guardada:", phoneNumberId);
    return;
  }

  // Tildes azules y "escribiendo…" mientras piensa la respuesta
  await graph(`${phoneNumberId}/messages`, token, {
    method: "POST",
    body: { messaging_product: "whatsapp", status: "read", message_id: message.id, typing_indicator: { type: "text" } },
  }).catch((err) => console.error("[neo-whatsapp] no se pudo marcar como leído:", err));

  const conversation: ChatMessage[] = rows
    .filter((r) => r.role !== "human")
    .map((r) => ({ role: r.role === "assistant" ? "assistant" : "user", content: r.content }));
  const meter = (usage:Usage) => db<void>("ai_usage?on_conflict=client_id,request_id", {
    method:"POST", prefer:"resolution=ignore-duplicates,return=minimal",
    body:{...usage,client_id:client.id,source:"whatsapp"},
  });
  const reply = text
    ? profile
      ? await askConfiguredAssistant(conversation, profile.system, profile.model, meter)
      : await askNeoAssistant(conversation, WHATSAPP_EXTRA + (name ? `\nLa persona figura en WhatsApp como "${name}".` : ""), meter)
    : "¡Hola! Por acá solo puedo leer mensajes escritos 🙈 ¿Me contás por texto en qué te puedo ayudar?";
  if (!reply) return;

  if (profile) {
    const current = await companyProfile(client, phoneNumberId, chat);
    if (current?.id !== profile.id || current.system !== profile.system) return;
  }
  const latest = await history(phoneNumberId, chat, 1);
  if (latest[0]?.wa_id !== message.id) return;

  const sent = await graph<{ messages?: { id?: string }[] }>(`${phoneNumberId}/messages`, token, {
    method: "POST",
    body: { messaging_product: "whatsapp", recipient_type: "individual", to: chat, type: "text", text: { preview_url: false, body: reply } },
  });
  await save(phoneNumberId, chat, "assistant", reply, sent.messages?.[0]?.id || null);
  console.log("[neo-whatsapp] contestado");
}
