import crypto from "node:crypto";

// Central de WhatsApp oficial de Neo Core Sys (Meta Tech Provider).
// Cada cliente conecta su número desde neo-core-sys.com.ar/conectar-whatsapp/<clave> y la central
// se lo pasa a su tienda. Los avisos de Meta van directo a cada tienda; si alguno llega acá, se reenvía.

const VERSION = process.env.NEXT_PUBLIC_META_GRAPH_VERSION || "v27.0";
const GRAPH = `https://graph.facebook.com/${VERSION}`;

export function hubConfig() {
  return {
    appId: process.env.NEXT_PUBLIC_META_APP_ID || "",
    configId: process.env.NEXT_PUBLIC_META_CONFIG_ID || "",
    appSecret: process.env.META_APP_SECRET || "",
    verifyToken: process.env.META_WEBHOOK_VERIFY_TOKEN || "",
    supabaseUrl: (process.env.SUPABASE_URL || "").replace(/\/$/, ""),
    supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
    encryptionKey: process.env.HUB_ENCRYPTION_KEY || "",
  };
}

export const isHubConfigured = () => Object.values(hubConfig()).every(Boolean);

export type HubClient = {
  id: string;
  slug: string;
  name: string;
  // Sin direcciones: el número es de Neo Core Sys y lo atiende el asistente propio de la central.
  handoff_url: string | null;
  handoff_secret: string;
  webhook_url: string | null;
};

// ---------- Base de datos (Supabase por REST, con la clave de servicio) ----------

export async function db<T>(path: string, init: { method?: string; body?: unknown; prefer?: string } = {}): Promise<T> {
  const { supabaseUrl, supabaseKey } = hubConfig();
  const res = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    method: init.method || "GET",
    headers: {
      apikey: supabaseKey,
      // Las claves nuevas (sb_secret_...) van solo en apikey; las viejas (JWT) también como Bearer.
      ...(supabaseKey.startsWith("eyJ") ? { Authorization: `Bearer ${supabaseKey}` } : {}),
      "Content-Type": "application/json",
      ...(init.prefer ? { Prefer: init.prefer } : {}),
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Base de datos (${res.status}): ${text.slice(0, 200)}`);
  return (text ? JSON.parse(text) : null) as T;
}

const CLIENT_FIELDS = "id,slug,name,handoff_url,handoff_secret,webhook_url";

export async function clientByKey(key: string): Promise<HubClient | null> {
  if (!/^[a-f0-9]{16,64}$/.test(key)) return null;
  const rows = await db<HubClient[]>(`wa_clients?select=${CLIENT_FIELDS}&connect_key=eq.${key}&active=eq.true&limit=1`);
  return rows[0] || null;
}

/** Cliente dueño de un número o de una cuenta de WhatsApp, para reenviarle un aviso. */
export async function clientForIds(phoneNumberId?: string, wabaId?: string): Promise<HubClient | null> {
  if (!phoneNumberId || !wabaId || !/^\d+$/.test(phoneNumberId) || !/^\d+$/.test(wabaId)) return null;
  const rows = await db<{ wa_clients: HubClient | null }[]>(
    `wa_connections?select=wa_clients!inner(${CLIENT_FIELDS})&phone_number_id=eq.${phoneNumberId}` +
    `&waba_id=eq.${wabaId}&status=eq.ok&wa_clients.active=eq.true&limit=2`
  );
  if (rows.length !== 1) return null;
  const client = rows[0].wa_clients;
  if (!client) return null;
  if (!client.webhook_url && client.slug !== "neo-core-sys" &&
      (client.handoff_url || process.env.WA_COMPANY_ASSISTANTS !== "true")) return null;
  return client;
}

// ---------- Cifrado de los tokens guardados ----------

const keyBytes = () => crypto.createHash("sha256").update(hubConfig().encryptionKey).digest();

export function encrypt(text: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", keyBytes(), iv);
  const data = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), data].map((b) => b.toString("base64")).join(".");
}

export function decrypt(value: string): string {
  const [iv, tag, data] = value.split(".").map((p) => Buffer.from(p, "base64"));
  const decipher = crypto.createDecipheriv("aes-256-gcm", keyBytes(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
}

// ---------- Firmas ----------

const hmac = (secret: string, body: Buffer | string) => crypto.createHmac("sha256", secret).update(body).digest("hex");

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/** ¿El aviso viene de Meta? HMAC-SHA256 del cuerpo tal cual llegó, con la clave secreta de la app. */
export function validMetaSignature(raw: Buffer, header: string | null) {
  const { appSecret } = hubConfig();
  if (!appSecret || !header?.startsWith("sha256=")) return false;
  return safeEqual(header, `sha256=${hmac(appSecret, raw)}`);
}

// ---------- Meta ----------

export async function graph<T = Record<string, unknown>>(path: string, token: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const res = await fetch(`${GRAPH}/${path}`, {
    method: init.method || "GET",
    headers: { Authorization: `Bearer ${token}`, ...(init.body ? { "Content-Type": "application/json" } : {}) },
    body: init.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Meta ${path.split("?")[0]} (${res.status}): ${data?.error?.message || ""}`.slice(0, 300));
  return data as T;
}

type Phone = { id: string; display_phone_number?: string; verified_name?: string };

/** Token guardado (descifrado) de un número conectado a la central. */
export async function connectionToken(phoneNumberId: string, clientId: string): Promise<string | null> {
  if (!/^\d+$/.test(phoneNumberId)) return null;
  const rows = await db<{ token_enc: string }[]>(
    `wa_connections?select=token_enc,wa_clients!inner(active)&client_id=eq.${encodeURIComponent(clientId)}&wa_clients.active=eq.true&phone_number_id=eq.${phoneNumberId}&status=eq.ok&limit=1`
  );
  return rows[0] ? decrypt(rows[0].token_enc) : null;
}

/**
 * Número propio de Neo Core Sys: los avisos quedan en la dirección de la app (esta central)
 * y se pide la sincronización de la coexistencia, como hace cada tienda con el suyo.
 */
async function setupOwnNumber(data: { wabaId: string; phoneNumberId: string; token: string }) {
  await graph(`${data.wabaId}/subscribed_apps`, data.token, { method: "POST" });
  for (const syncType of ["smb_app_state_sync", "history"]) {
    try {
      await graph(`${data.phoneNumberId}/smb_app_data`, data.token, {
        method: "POST",
        body: { messaging_product: "whatsapp", sync_type: syncType },
      });
    } catch (err) {
      console.error(`[whatsapp-hub] sincronización ${syncType}:`, err instanceof Error ? err.message : err);
    }
  }
}

/**
 * Termina el registro que hizo el cliente con el botón de Meta: cambia el código por el token,
 * busca el número, lo guarda en la central y se lo pasa a su tienda, que suscribe su propia
 * dirección de avisos y pide la sincronización de la coexistencia.
 */
/** Cuentas de WhatsApp (WABA) a las que el cliente le dio acceso a la app en el registro. */
async function grantedWabaIds(token: string, appToken: string): Promise<string[]> {
  const params = new URLSearchParams({ input_token: token, access_token: appToken });
  const res = await fetch(`${GRAPH}/debug_token?${params}`, { cache: "no-store", signal: AbortSignal.timeout(15000) });
  const json = await res.json().catch(() => ({}));
  const scopes: { scope?: string; target_ids?: string[] }[] = json?.data?.granular_scopes || [];
  console.info("[whatsapp-hub] permisos otorgados:", JSON.stringify({ scopes: json?.data?.scopes, granular: scopes, error: json?.error?.message }));
  const ids = scopes
    .filter((s) => s.scope === "whatsapp_business_management" || s.scope === "whatsapp_business_messaging")
    .flatMap((s) => s.target_ids || []);
  return [...new Set(ids)].filter((id) => /^\d+$/.test(id));
}

export async function connectClient(client: HubClient, input: { code: string; wabaId: string; phoneNumberId?: string; pageUrl?: string; redirectUri?: string }) {
  const { appId, appSecret } = hubConfig();
  if (input.wabaId && !/^\d+$/.test(input.wabaId)) throw new Error("Meta no devolvió la cuenta de WhatsApp. Probá de nuevo.");

  // Según cómo abrió la ventana, Meta ata el código a una dirección de vuelta distinta: se prueban las posibles.
  const redirects: (string | null)[] = [
    input.redirectUri || null,
    null,
    "https://staticxx.facebook.com/x/connect/xd_arbiter/",
    "https://www.neo-core-sys.com.ar/",
    input.pageUrl || null,
  ];
  let token = "";
  let lastError = "";
  for (const redirect of [...new Set(redirects)]) {
    const params = new URLSearchParams({ client_id: appId, client_secret: appSecret, code: input.code });
    if (redirect !== null) params.set("redirect_uri", redirect);
    const res = await fetch(`${GRAPH}/oauth/access_token?${params}`, { cache: "no-store", signal: AbortSignal.timeout(15000) });
    const tokenData = await res.json().catch(() => ({}));
    if (res.ok && tokenData.access_token) {
      token = tokenData.access_token;
      console.info(`[whatsapp-hub] código aceptado con redirect_uri=${redirect === null ? "(sin)" : JSON.stringify(redirect)}`);
      break;
    }
    lastError = `(${res.status}): ${tokenData?.error?.message || ""}`;
    console.warn(`[whatsapp-hub] redirect_uri=${redirect === null ? "(sin)" : JSON.stringify(redirect)} rechazado ${lastError}`);
    if (/been used|expired|vencid/i.test(lastError)) break; // código usado o vencido: no tiene sentido seguir
  }
  if (!token) throw new Error(`Meta no aceptó el registro ${lastError}`.slice(0, 300));

  // Si la ventana de Meta no avisó qué cuenta se eligió, se averigua con los permisos que otorgó el cliente.
  const wabaIds = input.wabaId ? [input.wabaId] : await grantedWabaIds(token, `${appId}|${appSecret}`);
  if (!wabaIds.length) throw new Error("Meta no devolvió la cuenta de WhatsApp. Probá de nuevo.");

  const found: { wabaId: string; phone: Phone }[] = [];
  for (const id of wabaIds) {
    const { data: phones = [] } = await graph<{ data?: Phone[] }>(
      `${id}/phone_numbers?fields=id,display_phone_number,verified_name`,
      token
    );
    for (const phone of phones) found.push({ wabaId: id, phone });
  }
  const match = found.find((f) => f.phone.id === String(input.phoneNumberId)) || (found.length === 1 ? found[0] : null);
  if (!match) throw new Error("No se encontró el número en la cuenta de WhatsApp.");
  const { phone } = match;
  input = { ...input, wabaId: match.wabaId };

  const row = {
    client_id: client.id,
    waba_id: input.wabaId,
    phone_number_id: phone.id,
    display_phone: phone.display_phone_number || null,
    verified_name: phone.verified_name || null,
    token_enc: encrypt(token),
    connected_at: new Date().toISOString(),
  };

  // Antes de entregar el token o cambiar suscripciones, comprobar el titular.
  const existing = await db<{ client_id: string }[]>(
    `wa_connections?select=client_id&phone_number_id=eq.${encodeURIComponent(phone.id)}`
  );
  if (existing.some(row => row.client_id !== client.id)) {
    throw new Error("El número ya está vinculado a otra empresa.");
  }
  let handoffError: string | null = null;
  try {
    const data = { wabaId: input.wabaId, phoneNumberId: phone.id, token };
    if (client.handoff_url) await handoff(client, data);
    else await setupOwnNumber(data);
  } catch (err) {
    handoffError = err instanceof Error ? err.message : String(err);
  }

  const saved = await db<{ id: string }[]>(existing.length
    ? `wa_connections?select=id&client_id=eq.${client.id}&phone_number_id=eq.${phone.id}`
    : "wa_connections?select=id", {
    method: existing.length ? "PATCH" : "POST",
    prefer: "return=representation",
    body: { ...row, status: handoffError ? "error" : "ok", last_error: handoffError },
  });
  if (saved.length !== 1) throw new Error("No se pudo confirmar la conexión.");

  if (handoffError) {
    console.error(`[whatsapp-hub] ${client.slug}: la tienda no recibió el número:`, handoffError);
    throw new Error("Meta conectó el número, pero la tienda no lo pudo guardar. Ya nos llegó el aviso y lo resolvemos.");
  }
  return { displayPhone: phone.display_phone_number || "", name: phone.verified_name || "" };
}

/** Le pasa el número conectado a la tienda del cliente, firmado con su clave compartida. */
async function handoff(client: HubClient, data: { wabaId: string; phoneNumberId: string; token: string }) {
  const body = JSON.stringify({ ...data, at: Date.now() });
  const res = await fetch(client.handoff_url as string, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Neo-Signature": `sha256=${hmac(client.handoff_secret, body)}` },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(45000),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`La tienda respondió ${res.status}: ${text.slice(0, 200)}`);
  }
}

// El reenvío conserva el cuerpo firmado completo. Rechazar lotes sin destino único.
export function idsInPayload(payload: unknown): { phoneNumberId?: string; wabaId?: string } {
  const entries = (payload as { entry?: { id?: string; changes?: { value?: { metadata?: { phone_number_id?: string } } }[] }[] })?.entry;
  if (!Array.isArray(entries) || !entries.length) return {};
  let phoneNumberId: string | undefined;
  let wabaId: string | undefined;
  for (const entry of entries) {
    if (typeof entry?.id !== "string" || !/^\d+$/.test(entry.id) || (wabaId && wabaId !== entry.id)) return {};
    wabaId = entry.id;
    if (!Array.isArray(entry.changes) || !entry.changes.length) return {};
    for (const change of entry.changes) {
      const id = change?.value?.metadata?.phone_number_id;
      if (typeof id !== "string" || !/^\d+$/.test(id) || (phoneNumberId && phoneNumberId !== id)) return {};
      phoneNumberId = id;
    }
  }
  return { phoneNumberId, wabaId };
}
