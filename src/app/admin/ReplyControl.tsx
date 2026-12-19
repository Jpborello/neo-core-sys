"use client";
import { useState, useEffect, useRef } from "react";
import s from "./panel.module.css";
type Control = {
  configured: boolean;
  mode: "paused" | "store" | "assistant";
  binding: string;
  revision: string;
  localEnabled: boolean;
  official: boolean;
  assistant: string | null;
};
type Bot = { id: string; name: string; enabled: boolean };
export default function ReplyControl({
  request,
  bots,
  owner = false,
}: {
  owner?: boolean;
  request: (data: object) => Promise<Control>;
  bots: Bot[];
}) {
  const [state, setState] = useState<Control>();
  const [selected, setSelected] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const initial = useRef(request);
  useEffect(() => {
    let live = true;
    initial
      .current({})
      .then((value) => {
        if (live) setState(value);
      })
      .catch(() => {
        if (live) setNotice("No se pudo verificar el estado.");
      });
    return () => {
      live = false;
    };
  }, []);
  const active = bots.find((bot) => bot.id === state?.assistant && bot.enabled);
  const chosen = bots.find((bot) => bot.id === selected && bot.enabled);
  async function apply(mode?: Control["mode"]) {
    if (
      mode &&
      mode !== "paused" &&
      !window.confirm(
        "¿Permitir respuestas automáticas de " +
          (mode === "store" ? "la tienda" : chosen?.name) +
          " en el canal actual?",
      )
    )
      return;
    setBusy(true);
    try {
      const next = await request(
        mode
          ? {
              mode,
              assistant: chosen?.id,
              revision: state?.revision,
              binding: state?.binding,
            }
          : {},
      );
      setState(next);
      setNotice(
        mode && next.mode === mode
          ? "Configuración guardada."
          : "Estado actualizado.",
      );
    } catch {
      setState(undefined);
      setNotice(
        "No se pudo confirmar el cambio. Actualizá el estado antes de reintentar.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (state && !state.configured) return null;
  return (
    <article>
      <small>Respuestas automáticas</small>
      <h2>
        {!state
          ? "Verificar estado"
          : !state.localEnabled
            ? "Pausado por la tienda"
            : state.mode === "paused"
              ? "En pausa"
              : state.mode === "store"
                ? "Bot de la tienda"
                : active
                  ? active.name
                  : "Asistente no disponible"}
      </h2>
      {state && (
        <p>
          {state.official
            ? "Canal oficial de Meta. Si se vuelve a vincular el número, las respuestas quedan en pausa."
            : "Canal QR. Al vincular Meta, el QR deja de responder y el canal oficial empieza en pausa."}
        </p>
      )}
      <fieldset disabled={busy} className={s.lab}>
        <div className={s.actions}>
          <button type="button" onClick={() => apply()}>
            Actualizar estado
          </button>
          {state && (
            <button
              type="button"
              className={s.primary}
              disabled={state.mode === "paused"}
              onClick={() => apply("paused")}
            >
              Pausar respuestas
            </button>
          )}
          {state?.localEnabled && (
            <button
              type="button"
              disabled={state.mode === "store"}
              onClick={() => apply("store")}
            >
              Usar bot de la tienda
            </button>
          )}
        </div>
        {state && (
          <label>
            Asistente de Neo Core IA
            <select
              value={selected}
              onChange={(event) => setSelected(event.target.value)}
            >
              <option value="">Elegir asistente</option>
              {bots.map((bot) => (
                <option key={bot.id} value={bot.id} disabled={!bot.enabled}>
                  {bot.name}
                  {bot.enabled ? "" : " · desactivado"}
                </option>
              ))}
            </select>
          </label>
        )}
        {state && (
          <button
            type="button"
            disabled={
              !state.official ||
              !state.localEnabled ||
              !chosen ||
              chosen.id === state.assistant
            }
            onClick={() => apply("assistant")}
          >
            Usar asistente seleccionado
          </button>
        )}
      </fieldset>
      <p>
        {owner
          ? "Para usar un asistente, vinculá Meta y pedí su habilitación a Neo Core."
          : "Para usar un asistente, vinculá Meta y habilitalo en Asistentes."}{" "}
        La pausa local de la tienda tiene prioridad.
      </p>
      <p role="status">{busy ? "Consultando…" : notice}</p>
    </article>
  );
}
