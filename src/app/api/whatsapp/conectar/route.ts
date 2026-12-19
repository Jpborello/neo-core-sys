import { NextResponse } from "next/server";
import { clientByKey, connectClient, isHubConfigured } from "@/lib/whatsappHub";

// Lo llama la página de conexión cuando el cliente termina la ventana de Meta.
export const maxDuration = 60;

export async function POST(request: Request) {
  if (!isHubConfigured()) {
    return NextResponse.json({ error: "La conexión de WhatsApp todavía no está habilitada." }, { status: 503 });
  }
  let body: { key?: unknown; code?: unknown; wabaId?: unknown; phoneNumberId?: unknown; pageUrl?: unknown; redirectUri?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Pedido ilegible" }, { status: 400 });
  }
  const key = String(body.key || "");
  const code = String(body.code || "");
  if (!key || !code) return NextResponse.json({ error: "Faltan datos" }, { status: 400 });

  try {
    const client = await clientByKey(key);
    if (!client) return NextResponse.json({ error: "El link de conexión no es válido." }, { status: 404 });
    const result = await connectClient(client, {
      code,
      wabaId: String(body.wabaId || ""),
      phoneNumberId: body.phoneNumberId ? String(body.phoneNumberId) : undefined,
      // Solo se acepta una dirección del propio sitio.
      pageUrl: /^https:\/\/www\.neo-core-sys\.com\.ar\/[\w/-]*$/.test(String(body.pageUrl || "")) ? String(body.pageUrl) : undefined,
      // La dirección de vuelta que usó la ventana de Meta: solo se acepta la del SDK de Facebook o la del sitio.
      redirectUri: /^https:\/\/(staticxx\.facebook\.com\/x\/connect\/xd_arbiter\/|www\.neo-core-sys\.com\.ar\/)/.test(String(body.redirectUri || ""))
        ? String(body.redirectUri).slice(0, 2000)
        : undefined,
    });
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error("[whatsapp-hub] conectar:", err);
    // Los errores de red o de la base no se le muestran tal cual al cliente.
    const internal = !(err instanceof Error) || err instanceof TypeError || err.message.startsWith("Base de datos");
    const message = internal ? "No se pudo conectar el número. Probá de nuevo en un rato." : (err as Error).message;
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
