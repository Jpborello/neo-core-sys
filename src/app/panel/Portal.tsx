"use client";
import { useState, type FormEvent } from "react";
import ReplyControl from "../admin/ReplyControl";
import Integrations from "../admin/Integrations";
import s from "../admin/panel.module.css";
import styles from "./portal.module.css";
import type { Profile } from "./types";

const tabs = ["WhatsApp", "Asistentes", "Catálogo", "Mi cuenta"];
export default function Portal() {
  const [token, setToken] = useState("");
  const [profile, setProfile] = useState<Profile>();
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState(0);
  const [link, setLink] = useState("");
  async function api(action: string, fields: object = {}) {
    const res = await fetch("/panel/api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
      body: JSON.stringify({ ...fields, action }),
    });
    if (!res.ok) {
      if (token && [401, 403].includes(res.status)) {
        setToken("");
        setProfile(undefined);
        setLink("");
        setNotice("Volvé a iniciar sesión.");
      }
      throw Error(
        res.status === 429
          ? "Demasiados intentos. Probá más tarde."
          : action === "login"
            ? "Revisá tu usuario y contraseña."
            : res.status === 401
              ? "Volvé a iniciar sesión."
              : "No se pudo completar la operación. Intentá nuevamente.",
      );
    }
    return res.json();
  }
  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setNotice("");
    try {
      await fn();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Revisá la conexión.");
    } finally {
      setBusy(false);
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<
      string,
      string
    >;
    run(async () => {
      if (!profile) {
        const session = await api("login", data);
        setToken(session.token);
        setProfile(session.profile);
        setTab(0);
        setLink("");
      } else if (tab === 3) {
        if (data.password !== data.repeat)
          throw Error("Las contraseñas no coinciden.");
        await api("password", { password: data.password });
        form.reset();
        setNotice("Contraseña actualizada.");
      } else {
        const result = await api("instructions", data);
        setProfile(result.profile);
        setNotice("Instrucciones guardadas.");
      }
    });
  }
  return (
    <div className={s.panel}>
      <header>
        <strong>
          Neo Core <i>IA</i>
        </strong>
        <small>Portal de clientes</small>
        {profile && (
          <button
            disabled={busy}
            onClick={() =>
              run(async () => {
                try {
                  await api("logout");
                } finally {
                  window.location.reload();
                }
              })
            }
          >
            Cerrar sesión
          </button>
        )}
      </header>
      {!profile ? (
        <form onSubmit={submit} method="post" className={s.login}>
          <small>Acceso privado</small>
          <h1>Mi negocio</h1>
          <label>
            Usuario
            <input
              autoComplete="username"
              name="username"
              required
              autoCapitalize="none"
              spellCheck={false}
              maxLength={40}
            />
          </label>
          <label>
            Contraseña
            <input
              autoComplete="current-password"
              name="password"
              type="password"
              required
            />
          </label>
          <button className={s.primary} disabled={busy}>
            {busy ? "Ingresando…" : "Ingresar"}
          </button>
          <p role="status">{notice}</p>
          <p>Si olvidaste tu contraseña, contactá a Neo Core Sys.</p>
        </form>
      ) : (
        <section className={styles.content}>
          <small>Mi negocio</small>
          <h1>{profile.name}</h1>
          <nav>
            {tabs.map((text, i) => (
              <button
                key={text}
                disabled={busy}
                aria-pressed={tab === i}
                onClick={() => {
                  setTab(i);
                  setNotice("");
                  setLink("");
                }}
              >
                {text}
              </button>
            ))}
          </nav>
          <p role="status">{notice}</p>
          {tab === 0 && (
            <>
              <ReplyControl
                owner
                bots={profile.bots}
                request={(data) => api("control", data)}
              />
              <article>
                <small>WhatsApp Business</small>
                <h2>Conexión oficial de Meta</h2>
                {profile.lines.length ? (
                  <p>{profile.lines.join(" · ")}</p>
                ) : (
                  <>
                    <p>
                      Tené a mano tu celular y la cuenta de Facebook de tu
                      negocio. Al vincular el número, las respuestas automáticas
                      del canal oficial quedan en pausa.
                    </p>
                    {link ? (
                      <div className={s.actions}>
                        <a href={link} target="_blank" rel="noreferrer">
                          Continuar con Meta ↗
                        </a>
                      </div>
                    ) : (
                      <button
                        disabled={busy}
                        className={s.primary}
                        onClick={() =>
                          run(async () => setLink((await api("link")).url))
                        }
                      >
                        Vincular mi WhatsApp
                      </button>
                    )}
                  </>
                )}
                <p>
                  Para ver y responder conversaciones, abrí WhatsApp Business en
                  tu celular.
                </p>
              </article>
            </>
          )}
          {tab === 1 && (
            <>
              {!profile.bots.length && <p>No hay asistentes configurados.</p>}
              {profile.bots.map((bot) => (
                <article key={bot.id}>
                  <small>{bot.enabled ? "Habilitado" : "Desactivado"}</small>
                  <h2>{bot.name}</h2>
                  <form onSubmit={submit} method="post">
                    <input type="hidden" name="id" value={bot.id} />
                    <label>
                      Instrucciones de atención
                      <textarea
                        name="instructions"
                        defaultValue={bot.instructions}
                        required
                        maxLength={6000}
                      />
                    </label>
                    <p>
                      Si el asistente está activo, los cambios se aplican a las
                      próximas respuestas.
                    </p>
                    <button disabled={busy} className={s.primary}>
                      Guardar instrucciones
                    </button>
                  </form>
                </article>
              ))}
            </>
          )}
          {tab === 2 &&
            (profile.catalog ? (
              <Integrations readOnly request={(data) => api("store", data)} />
            ) : (
              <p>Catálogo sin conectar.</p>
            ))}
          {tab === 3 && (
            <article>
              <h2>Cambiar contraseña</h2>
              <p>Elegí una contraseña propia de al menos 12 caracteres.</p>
              <form method="post" onSubmit={submit}>
                <label>
                  Nueva contraseña
                  <input
                    name="password"
                    autoComplete="new-password"
                    type="password"
                    required
                    minLength={12}
                    maxLength={128}
                  />
                </label>
                <label>
                  Repetí la contraseña
                  <input
                    name="repeat"
                    autoComplete="new-password"
                    type="password"
                    required
                    minLength={12}
                    maxLength={128}
                  />
                </label>
                <button className={s.primary} disabled={busy}>
                  Guardar contraseña
                </button>
              </form>
            </article>
          )}
        </section>
      )}
    </div>
  );
}
