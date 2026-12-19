import type { Profile } from "../types";

const reply = (data: unknown, status = 200) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
const fail = (status = 403) => reply({}, status);
export async function POST(req: Request) {
  const base = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const apikey = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!base || !apikey) return fail(503);
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return fail(415);
  try {
    const input = await req.json();
    if (
      !input ||
      typeof input.action !== "string" ||
      "client" in input ||
      "client_id" in input ||
      "company" in input
    )
      return fail();
    const action = input.action;
    let auth = req.headers.get("authorization") || "";
    const call = (path: string, body: unknown, method = "POST") =>
      fetch(base + path, {
        method,
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(12000),
        headers: {
          apikey,
          "Content-Type": "application/json",
          ...(auth ? { Authorization: auth } : {}),
        },
        body: JSON.stringify(body),
      });
    if (action === "login") {
      if (
        typeof input.username !== "string" ||
        !/^[a-z0-9_]{3,40}$/i.test(input.username.trim()) ||
        typeof input.password !== "string"
      )
        return fail(401);
      auth = "";
      const res = await call("/auth/v1/token?grant_type=password", {
        email: input.username.trim().toLowerCase() + "@clientes.neo.invalid",
        password: input.password,
      });
      if (!res.ok) return fail(res.status === 429 ? 429 : 401);
      const { access_token } = await res.json();
      if (!access_token) return fail(401);
      auth = "Bearer " + access_token;
    }
    if (!auth.startsWith("Bearer ")) return fail(401);
    if (action === "logout") {
      const res = await call("/auth/v1/logout?scope=local", {});
      return res.ok ? reply({}) : fail(401);
    }
    if (
      ![
        "login",
        "profile",
        "instructions",
        "link",
        "store",
        "control",
        "password",
      ].includes(action)
    )
      return fail();
    const res = await call(
      "/rest/v1/rpc/neo_owner_portal",
      action === "instructions"
        ? {
            operation: "instructions",
            bot: input.id,
            guidance: input.instructions,
          }
        : { operation: action === "link" ? "link" : "profile" },
    );
    if (!res.ok) return fail(res.status === 401 ? 401 : 403);
    if (action === "link") {
      const { key } = await res.json();
      return typeof key === "string" && /^[a-f0-9]{16,64}$/.test(key)
        ? reply({
            url: "https://www.neo-core-sys.com.ar/conectar-whatsapp/" + key,
          })
        : fail();
    }
    const profile: Profile = await res.json();
    if (!profile?.id) return fail();
    if (action === "password") {
      if (
        typeof input.password !== "string" ||
        input.password.length < 12 ||
        input.password.length > 128
      )
        return fail(400);
      const changed = await call(
        "/auth/v1/user",
        { password: input.password },
        "PUT",
      );
      return changed.ok ? reply({}) : fail(400);
    }
    if (action === "store") {
      if (
        !profile.catalog ||
        !["status", "search", "test"].includes(input.operation)
      )
        return fail();
      const { storeFor, readCatalog, searchCatalog } = await import(
        "@/lib/neoStore"
      );
      const store = storeFor(profile.id);
      if (!store) return fail(503);
      const info = { configured: true, enabled: true, origin: store.origin };
      if (input.operation === "status") return reply(info);
      const items = await readCatalog(store);
      return reply({
        ...info,
        count: items.length,
        results:
          input.operation === "search"
            ? searchCatalog(
                items,
                store.origin,
                String(input.query || "").slice(0, 150),
                String(input.size || "").slice(0, 20),
                String(input.color || "").slice(0, 40),
              )
            : [],
      });
    }
    if (action === "control") {
      const { controlConfig } = await import("@/lib/whatsappControl");
      const config = controlConfig(profile.id);
      if (!config) return reply({ configured: false });
      const { mode, revision, binding, assistant } = input;
      if (
        mode !== undefined &&
        !["paused", "store", "assistant"].includes(mode)
      )
        return fail();
      if (
        mode === "assistant" &&
        !profile.bots.some((b) => b.id === assistant && b.enabled)
      )
        return fail();
      const result = await fetch(config.origin + "/api/neo/control", {
        method: "POST",
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + config.controlKey,
        },
        body: JSON.stringify({
          client: profile.id,
          mode,
          revision,
          binding,
          assistant,
        }),
      });
      if (!result.ok) return fail(502);
      const state = await result.json();
      return reply({
        configured: true,
        mode: state.mode,
        revision: state.revision,
        binding: state.binding,
        assistant: state.assistant,
        official: state.official,
        localEnabled: state.localEnabled,
      });
    }
    return reply({
      profile,
      ...(action === "login" ? { token: auth.slice(7) } : {}),
    });
  } catch {
    return fail(502);
  }
}
