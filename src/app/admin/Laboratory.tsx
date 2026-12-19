"use client";
import { useState, type FormEvent } from "react";
import type { Usage, ChatMessage } from "@/lib/neoAssistant";
import s from "./panel.module.css";
import { defaultCompanyModel } from "./model.mjs";

type Draft = { name: string; instructions: string; model: string | null };
type Result = { answer: string | null; usage: Usage | null; saved: boolean };
const blank = { name: "", instructions: "", model: defaultCompanyModel };

export default function Laboratory({
  bots,
  demo,
  allowCatalog,
  send,
}: {
  bots: (Draft & { id: string; enabled: boolean })[];
  demo: boolean;
  allowCatalog: boolean;
  send: (data: object) => Promise<Result>;
}) {
  const [id, choose] = useState(bots[0]?.id || "");
  const [draft, update] = useState<Draft>(bots[0] || blank);
  const [messages, setMessages] = useState<
    (ChatMessage & { result?: Result })[]
  >([]);
  const [question, setQuestion] = useState("");
  const [catalog, setCatalog] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  function clear() {
    setMessages([]);
    setQuestion("");
    setError("");
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy || !question.trim()) return;
    const next: ChatMessage[] = [
      ...messages,
      { role: "user", content: question.trim() },
    ];
    setBusy(true);
    setError("");
    try {
      const result = await send({
        catalog,
        name: draft.name,
        instructions: draft.instructions,
        model: draft.model || "",
        messages: next.slice(-8).map(({ role, content }) => ({
          role,
          content: content.slice(0, 8000),
        })),
      });
      if (!result.answer) {
        setError(
          "No llegó una respuesta. Revisá el modelo y la configuración de OpenRouter." +
            (result.usage ? " La solicitud generó consumo." : ""),
        );
        return;
      }
      setMessages([
        ...next,
        { role: "assistant", content: result.answer, result },
      ]);
      setQuestion("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo completar la prueba.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <article>
      <small>Laboratorio · {demo ? "Demo" : "OpenRouter"}</small>
      <h2>Probá una conversación</h2>
      <p>
        El borrador y el chat se descartan al salir de esta pestaña. No se
        envían mensajes de WhatsApp.
      </p>
      <form onSubmit={submit}>
        <fieldset disabled={busy} className={s.lab}>
          <label>
            Configuración inicial
            <select
              value={id}
              onChange={(e) => {
                choose(e.target.value);
                update(bots.find((b) => b.id === e.target.value) || blank);
                clear();
              }}
            >
              <option value="">Borrador nuevo</option>
              {bots.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                  {b.enabled ? "" : " · desactivado"}
                </option>
              ))}
            </select>
          </label>
          <label>
            Nombre del asistente
            <input
              required
              maxLength={80}
              value={draft.name}
              onChange={(e) => update({ ...draft, name: e.target.value })}
            />
          </label>
          <label>
            Modelo de OpenRouter
            <input
              placeholder={defaultCompanyModel}
              maxLength={120}
              value={draft.model || ""}
              onChange={(e) => update({ ...draft, model: e.target.value })}
            />
          </label>
          <label>
            Instrucciones de prueba
            <textarea
              required
              maxLength={6000}
              value={draft.instructions}
              onChange={(e) =>
                update({ ...draft, instructions: e.target.value })
              }
            />
          </label>
          {demo ? (
            <p>Ingresá al panel real para probar el modelo.</p>
          ) : (
            <>
              {allowCatalog && (
                <label>
                  <input
                    type="checkbox"
                    checked={catalog}
                    onChange={(e) => {
                      setCatalog(e.target.checked);
                      setMessages([]);
                    }}
                  />{" "}
                  Consultar catálogo en vivo y enviar coincidencias a
                  OpenRouter. Cambiar esta opción reinicia el chat.
                </label>
              )}
              <p>
                Cada consulta puede generar cargos. OpenRouter recibe las
                instrucciones, el conocimiento habilitado y los últimos 8
                mensajes. Usá datos ficticios.
              </p>
              <div aria-live="polite">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={m.role === "user" ? s.question : s.answer}
                  >
                    <small>
                      {m.role === "user" ? "Cliente de prueba" : "Asistente"}
                    </small>
                    <p>{m.content}</p>
                    {m.result && (
                      <small>
                        {m.result.usage
                          ? [
                              m.result.usage.model,
                              m.result.usage.input_tokens +
                                " tokens de entrada",
                              m.result.usage.output_tokens + " de salida",
                              m.result.usage.cost_usd == null
                                ? "Costo sin informar"
                                : "USD " + m.result.usage.cost_usd,
                              m.result.saved
                                ? "Registrado"
                                : "No se pudo guardar",
                            ].join(" · ")
                          : "Sin datos de consumo"}
                      </small>
                    )}
                  </div>
                ))}
              </div>
              <label>
                Mensaje de prueba
                <input
                  required
                  maxLength={2000}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="¿Qué días hacen entregas?"
                />
              </label>
              <div className={s.actions}>
                <button
                  className={s.primary}
                  disabled={
                    !question.trim() ||
                    !draft.name.trim() ||
                    !draft.instructions.trim()
                  }
                >
                  {busy ? "Consultando…" : "Enviar prueba"}
                </button>
                <button type="button" onClick={clear}>
                  Limpiar chat
                </button>
              </div>
              {error && <p role="alert">{error}</p>}
            </>
          )}
        </fieldset>
      </form>
    </article>
  );
}
