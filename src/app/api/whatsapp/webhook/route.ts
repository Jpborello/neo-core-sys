import { after, NextResponse } from "next/server";
import { handleNeoWebhook } from "@/lib/neoWhatsappBot";
import { clientForIds, hubConfig, idsInPayload, validMetaSignature } from "@/lib/whatsappHub";

// Dirección de avisos de la app de Meta. Cada tienda suscribe su propia dirección al conectar el número,
// así que acá llega poco; lo que llegue se reenvía a la tienda dueña del número, con la firma original de Meta.
export const maxDuration = 60;

export async function GET(request: Request) {
  const p = new URL(request.url).searchParams;
  const { verifyToken } = hubConfig();
  if (verifyToken && p.get("hub.mode") === "subscribe" && p.get("hub.verify_token") === verifyToken) {
    return new Response(p.get("hub.challenge") || "", { status: 200, headers: { "Content-Type": "text/plain" } });
  }
  return new Response("Forbidden", { status: 403 });
}

export async function POST(request: Request) {
  const raw = Buffer.from(await request.arrayBuffer());
  const signature = request.headers.get("x-hub-signature-256");
  if (!validMetaSignature(raw, signature)) {
    console.error("[whatsapp-hub] firma inválida");
    return NextResponse.json({ error: "Firma inválida" }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw.toString("utf8"));
  } catch {
    return NextResponse.json({ error: "Aviso ilegible" }, { status: 400 });
  }

  // Se contesta al toque (si Meta espera de más, reenvía el aviso) y el reenvío sigue atrás.
  after(async () => {
    const { phoneNumberId, wabaId } = idsInPayload(payload);
    try {
      const client = await clientForIds(phoneNumberId, wabaId);
      if (!client) {
        console.log("[whatsapp-hub] aviso sin cliente:", phoneNumberId || wabaId || "sin ids");
        return;
      }
      // Número propio de Neo Core Sys: lo atiende el asistente de la central.
      if (!client.webhook_url) {
        await handleNeoWebhook(payload);
        return;
      }
      const res = await fetch(client.webhook_url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Hub-Signature-256": signature as string },
        body: raw,
        cache: "no-store",
        signal: AbortSignal.timeout(30000),
      });
      if (!res.ok) console.error(`[whatsapp-hub] ${client.slug} respondió ${res.status} al reenvío`);
    } catch (err) {
      console.error("[whatsapp-hub] reenvío:", err);
    }
  });
  return NextResponse.json({ ok: true });
}
