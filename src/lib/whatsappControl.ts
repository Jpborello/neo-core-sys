import { timingSafeEqual } from "node:crypto";
import { db } from "@/lib/whatsappHub";
import { companyPrompt } from "@/lib/companyAssistant";
import { companyModel } from "@/app/admin/model.mjs";

const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
export function controlConfig(client: string) {
  if (typeof client !== "string" || !uuid.test(client)) return null;
  const raw =
    process.env["NEO_CONTROL_" + client.replaceAll("-", "").toUpperCase()];
  if (!raw) return null;
  const data = JSON.parse(raw);
  if (
    !/^https:\/\/[a-z0-9.-]+$/.test(data.origin) ||
    !data.controlKey ||
    data.controlKey.length < 32 ||
    !data.profileKey ||
    data.profileKey.length < 32
  )
    return null;
  return data as { origin: string; controlKey: string; profileKey: string };
}

export async function liveProfile(
  input: { client: string; assistant: string; phone: string },
  auth: string,
) {
  const config = controlConfig(input.client);
  if (!config) return null;
  const expected = Buffer.from("Bearer " + config.profileKey);
  const actual = Buffer.from(auth);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected))
    return null;
  const { client, assistant, phone } = input;
  if (
    typeof assistant !== "string" ||
    !uuid.test(assistant) ||
    typeof phone !== "string" ||
    !/^\d+$/.test(phone)
  )
    return null;
  const scope = "client_id=eq." + client;
  const connections = await db<
    { wa_clients: { name: string; webhook_url: string } }[]
  >(
    "wa_connections?select=wa_clients!inner(name,webhook_url)&" +
      scope +
      "&phone_number_id=eq." +
      phone +
      "&status=eq.ok&wa_clients.active=eq.true",
  );
  if (
    connections.length !== 1 ||
    new URL(connections[0].wa_clients.webhook_url).origin !== config.origin
  )
    return null;
  const [bot] = await db<
    { name: string; instructions: string; model: string | null }[]
  >(
    "ai_assistants?select=name,instructions,model&" +
      scope +
      "&id=eq." +
      assistant +
      "&enabled=eq.true",
  );
  if (!bot) return null;
  const docs = await db<{ title: string; content: string }[]>(
    "knowledge_base?select=title,content&" +
      scope +
      "&enabled=eq.true&order=created_at.desc,id&limit=10",
  );
  return {
    system: companyPrompt(connections[0].wa_clients.name, bot, docs),
    model: companyModel(bot.model),
  };
}
