import type { Usage, ChatMessage } from "@/lib/neoAssistant";
import { companyModel } from "../model.mjs";
export const maxDuration = 75;

const reply = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });

export async function POST(request: Request) {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const apikey = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !apikey) return reply({}, 503);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply({}, 415);
  try {
    const input = await request.json();
    const headers = { apikey, "Content-Type": "application/json" };
    const post = (path: string, body: unknown, auth?: string) =>
      fetch(url + path, {
        method: "POST",
        cache: "no-store",
        redirect: "error",
        headers: { ...headers, ...(auth && { Authorization: auth }) },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(12000),
      });

    if (input?.action === "login") {
      if (typeof input.email !== "string" || typeof input.password !== "string")
        return reply({}, 400);
      const login = await post("/auth/v1/token?grant_type=password", {
        email: input.email.trim(),
        password: input.password,
      });
      if (!login.ok) return reply({}, login.status === 429 ? 429 : 401);
      const { access_token } = await login.json();
      if (!access_token) return reply({}, 401);
      const check = await post(
        "/rest/v1/rpc/neo_admin",
        { payload: { action: "list" } },
        "Bearer " + access_token,
      );
      if (!check.ok) return reply({}, check.status === 403 ? 403 : 502);
      return reply({ token: access_token, companies: await check.json() });
    }

    const auth = request.headers.get("authorization");
    if (!auth?.startsWith("Bearer ")) return reply({}, 401);
    if (input?.action === "logout") {
      const logout = await post("/auth/v1/logout?scope=local", {}, auth);
      return reply({}, logout.ok ? 200 : 401);
    }
    const storeRpc = (activate?: boolean) =>
      post(
        "/rest/v1/rpc/neo_admin_store",
        { company: input.client, activate },
        auth,
      );
    if (input?.action === "control") {
      const allowed = await storeRpc();
      if (!allowed.ok) return reply({}, allowed.status);
      const { controlConfig } = await import("@/lib/whatsappControl");
      const config = controlConfig(input.client);
      if (!config) return reply({ configured: false });
      const { client, mode, revision, binding, assistant } = input;
      if (
        mode !== undefined &&
        !["paused", "store", "assistant"].includes(mode)
      )
        return reply({}, 400);
      const result = await fetch(config.origin + "/api/neo/control", {
        method: "POST",
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + config.controlKey,
        },
        body: JSON.stringify({ client, mode, revision, binding, assistant }),
      });
      if (!result.ok) return reply({}, 502);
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
    if (input?.action === "store") {
      const state = await storeRpc();
      if (!state.ok) return reply({}, state.status);
      const { storeFor, readCatalog, searchCatalog } = await import(
        "@/lib/neoStore"
      );
      const store = storeFor(input.client);
      if (!store) return reply({ configured: false, enabled: false });
      const { enabled } = await state.json();
      const info = { configured: true, enabled, origin: store.origin };
      if (input.operation === "status") return reply(info);
      if (!["test", "enable", "disable", "search"].includes(input.operation))
        return reply({}, 400);
      if (input.operation === "search" && !enabled) return reply({}, 403);
      const items =
        input.operation === "disable" ? [] : await readCatalog(store);
      if (input.operation === "enable" || input.operation === "disable") {
        const updated = await storeRpc(input.operation === "enable");
        if (!updated.ok) return reply({}, updated.status);
        info.enabled = (await updated.json()).enabled;
      }
      const results =
        input.operation === "search"
          ? searchCatalog(
              items,
              store.origin,
              String(input.query || "").slice(0, 150),
              String(input.size || "").slice(0, 20),
              String(input.color || "").slice(0, 40),
            )
          : [];
      return reply({ ...info, count: items.length, results });
    }
    if (input?.action === "lab" || input?.action === "usage") {
      const rpc = (operation: string, usage_data?: Usage) =>
        post(
          "/rest/v1/rpc/neo_admin_lab",
          { company: input.client, operation, usage_data },
          auth,
        );
      if (input.action === "usage") {
        const result = await rpc("usage");
        return result.ok
          ? reply(await result.json())
          : reply({}, result.status);
      }
      const { messages, name, instructions, model } = input;
      const valid = (s: unknown, max: number) =>
        typeof s === "string" && s.trim() && s.length <= max;
      if (
        !valid(name, 80) ||
        !valid(instructions, 6000) ||
        typeof model !== "string" ||
        model.length > 120 ||
        !Array.isArray(messages) ||
        messages.length < 1 ||
        messages.length > 8 ||
        messages.at(-1)?.role !== "user" ||
        !messages.every(
          (m) =>
            ["user", "assistant"].includes(m?.role) && valid(m.content, 8000),
        )
      )
        return reply({}, 400);
      const context = await rpc("context");
      if (!context.ok) return reply({}, context.status);
      const company = await context.json();
      let catalog = "";
      if (input.catalog === true) {
        const state = await storeRpc();
        if (!state.ok) return reply({}, state.status);
        const { storeFor, readCatalog, searchCatalog, catalogPrompt } =
          await import("@/lib/neoStore");
        const store = storeFor(input.client);
        if (!store || !(await state.json()).enabled) return reply({}, 424);
        const items = await readCatalog(store);
        const hits = searchCatalog(
          items,
          store.origin,
          messages.at(-1).content,
        );
        catalog = catalogPrompt(hits);
      }
      const { companyPrompt } = await import("@/lib/companyAssistant");
      const { askConfiguredAssistant } = await import("@/lib/neoAssistant");
      let usage: Usage | null = null;
      let saved = false;
      const answer = await askConfiguredAssistant(
        messages.map(({ role, content }: ChatMessage) => ({ role, content })),
        companyPrompt(company.name, { name, instructions }, company.docs) +
          catalog,
        companyModel(model),
        async (row) => {
          usage = row;
          saved = (await rpc("record", row)).ok;
        },
      );
      return reply({ answer, usage, saved });
    }
    if (input?.action === "link") {
      const result = await post(
        "/rest/v1/rpc/neo_admin_whatsapp_link",
        {
          company: input.client,
        },
        auth,
      );
      if (!result.ok) return reply({}, result.status);
      const { key } = await result.json();
      if (typeof key !== "string" || !/^[a-f0-9]{16,64}$/.test(key))
        return reply({}, 404);
      return reply({
        url: "https://www.neo-core-sys.com.ar/conectar-whatsapp/" + key,
      });
    }
    if (!["list", "detail", "create", "doc", "bot"].includes(input?.action))
      return reply({}, 400);
    if (input.action === "bot") {
      if (input.model != null && typeof input.model !== "string")
        return reply({}, 400);
      input.model = companyModel(input.model);
    }
    const result = await post(
      "/rest/v1/rpc/neo_admin",
      { payload: input },
      auth,
    );
    if (!result.ok)
      return reply(
        {},
        [400, 401, 403, 409].includes(result.status) ? result.status : 502,
      );
    return reply(await result.json());
  } catch (error) {
    return reply({}, error instanceof SyntaxError ? 400 : 502);
  }
}
