"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Connect.module.css";

const VERSION = process.env.NEXT_PUBLIC_META_GRAPH_VERSION || "v27.0";

type FBLoginResponse = { authResponse?: { code?: string } | null };
type FBSdk = {
  init: (opts: Record<string, unknown>) => void;
  login: (cb: (r: FBLoginResponse) => void, opts: Record<string, unknown>) => void;
};
declare global {
  interface Window {
    FB?: FBSdk;
    fbAsyncInit?: () => void;
  }
}

let sdk: Promise<FBSdk> | null = null;
function loadSdk(appId: string): Promise<FBSdk> {
  if (window.FB) return Promise.resolve(window.FB);
  sdk ||= new Promise((resolve, reject) => {
    window.fbAsyncInit = () => {
      window.FB!.init({ appId, autoLogAppEvents: true, xfbml: false, version: VERSION });
      resolve(window.FB!);
    };
    const s = document.createElement("script");
    s.src = "https://connect.facebook.net/es_LA/sdk.js";
    s.async = true;
    s.defer = true;
    s.crossOrigin = "anonymous";
    s.onerror = () => {
      sdk = null;
      reject(new Error("No se pudo abrir Facebook. Revisá la conexión o si tenés un bloqueador de anuncios."));
    };
    document.body.appendChild(s);
  });
  return sdk;
}

const fromFacebook = (origin: string) => {
  try {
    return /(^|\.)facebook\.com$/.test(new URL(origin).hostname);
  } catch {
    return false;
  }
};

type Session = { wabaId?: string; phoneNumberId?: string; cancelled?: boolean; error?: string; redirectUri?: string };

/** Botón "Conectar WhatsApp" con el registro oficial de Meta (coexistencia con la app del celular). */
export default function ConnectButton({ connectKey, appId, configId }: { connectKey: string; appId: string; configId: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ displayPhone: string; name: string } | null>(null);
  const session = useRef<Session>({});

  // Meta avisa por mensaje de la ventana qué cuenta y qué número se eligió.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!fromFacebook(event.origin)) return;
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.type !== "WA_EMBEDDED_SIGNUP") return;
        console.info("[conectar-whatsapp] Meta:", data.event);
        if (String(data.event).startsWith("FINISH")) {
          session.current = { ...session.current, wabaId: data.data?.waba_id, phoneNumberId: data.data?.phone_number_id };
        } else if (data.event === "CANCEL") session.current = { ...session.current, cancelled: true };
        else if (data.event === "ERROR") session.current = { ...session.current, error: data.data?.error_message || "Meta mostró un error." };
      } catch {}
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const finish = async (code: string) => {
    // El aviso con la cuenta a veces llega un instante después del código.
    for (let i = 0; i < 20 && !session.current.wabaId && !session.current.error; i += 1) {
      await new Promise((r) => setTimeout(r, 200));
    }
    if (session.current.error) throw new Error(session.current.error);
    // Sin el aviso de la ventana igual se manda el código: la central averigua la cuenta con los permisos otorgados.
    const res = await fetch("/api/whatsapp/conectar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: connectKey, code, ...session.current, pageUrl: window.location.origin + window.location.pathname }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "No se pudo conectar el número.");
    setDone({ displayPhone: data.displayPhone, name: data.name });
  };

  const start = async () => {
    setError("");
    setBusy(true);
    session.current = {};
    try {
      const FB = await loadSdk(appId);
      // Meta exige canjear el código con la misma dirección de vuelta que usó la ventana:
      // se toma de la dirección con la que el SDK abre esa ventana.
      const originalOpen = window.open;
      window.open = function (this: Window, ...args: Parameters<typeof window.open>) {
        try {
          const url = new URL(String(args[0] ?? ""), window.location.href);
          const redirect = url.searchParams.get("redirect_uri");
          if (redirect) session.current.redirectUri = redirect;
        } catch {}
        return originalOpen.apply(this, args);
      } as typeof window.open;
      setTimeout(() => {
        window.open = originalOpen;
      }, 3000);
      // El SDK de Facebook no acepta una función async como respuesta.
      FB.login(
        (response) => {
          const code = response?.authResponse?.code;
          if (!code) {
            setBusy(false);
            if (session.current.error) setError(session.current.error);
            return;
          }
          finish(code)
            .catch((e: Error) => setError(e.message))
            .finally(() => setBusy(false));
        },
        {
          config_id: configId,
          response_type: "code",
          override_default_response_type: true,
          extras: { setup: {}, featureType: "whatsapp_business_app_onboarding", sessionInfoVersion: "3" },
        }
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo abrir Facebook.");
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className={styles.ok} role="status">
        <b>¡Listo! Tu WhatsApp quedó conectado.</b>
        <span>
          {done.name ? `${done.name} · ` : ""}
          {done.displayPhone}
        </span>
        <span>Ya podés cerrar esta página. Seguí usando WhatsApp Business en el celular como siempre.</span>
      </div>
    );
  }

  return (
    <div className={styles.action}>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <button type="button" className="btn btn--solid" onClick={start} disabled={busy || !configId}>
        {busy ? "Conectando…" : "Conectar WhatsApp"}
      </button>
      {!configId && <p className={styles.note}>La conexión se habilita en los próximos días.</p>}
    </div>
  );
}
