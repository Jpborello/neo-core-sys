"use client";
import { useState, useEffect, useRef } from "react";
import type { ResultItem } from "@/lib/neoStore";
import s from "./panel.module.css";

type Info = {
  configured: boolean;
  enabled: boolean;
  origin?: string;
  count?: number;
  results?: ResultItem[];
};
const money = (n: number | null) =>
  n == null
    ? "Consultar"
    : n.toLocaleString("es-AR", { style: "currency", currency: "ARS" });
export default function Integrations({
  request,
  readOnly = false,
}: {
  request: (data: object) => Promise<Info>;
  readOnly?: boolean;
}) {
  const [info, setInfo] = useState<Info>();
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const initial = useRef(request);
  useEffect(() => {
    let live = true;
    initial
      .current({ operation: "status" })
      .then((data) => {
        if (live) setInfo(data);
      })
      .catch(() => {
        if (live) setStatus("No se pudo consultar la conexión.");
      });
    return () => {
      live = false;
    };
  }, []);
  async function run(operation: string, filters: object = {}) {
    setBusy(true);
    setStatus("");
    try {
      const data = await request({ operation, ...filters });
      setInfo(data);
      setStatus(
        operation === "disable"
          ? "Catálogo desconectado."
          : operation === "search"
            ? data.results?.length
              ? "Hasta 12 coincidencias."
              : "Sin coincidencias. Probá con otro nombre, talle o color."
            : "Conexión verificada. " +
              data.count +
              " artículos en el catálogo.",
      );
    } catch {
      setInfo(info ? { ...info, results: [] } : undefined);
      setStatus(
        "No se pudo verificar el catálogo. Revisá la configuración de la tienda.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <article>
      <small>Neo Core Store · Solo lectura</small>
      <h2>Catálogo de la tienda</h2>
      {!info ? (
        !status && <p>Consultando conexión…</p>
      ) : !info.configured ? (
        <p>
          Falta asociar el dominio y la clave de esta tienda en el servidor. No
          pegues credenciales en el panel.
        </p>
      ) : (
        <>
          <p>
            {info.enabled ? "Conectado" : "Desconectado"} · {info.origin}
          </p>
          <p>Consultá productos publicados sin modificar el stock.</p>
          <fieldset disabled={busy}>
            <div className={s.actions}>
              <button onClick={() => run("test")}>Probar conexión</button>
              {!readOnly && (
                <button
                  className={info.enabled ? "" : s.primary}
                  onClick={() => run(info.enabled ? "disable" : "enable")}
                >
                  {info.enabled ? "Desconectar" : "Conectar catálogo"}
                </button>
              )}
            </div>
            {info.enabled && (
              <form
                className={s.search}
                onSubmit={(e) => {
                  e.preventDefault();
                  run(
                    "search",
                    Object.fromEntries(new FormData(e.currentTarget)),
                  );
                }}
              >
                <label>
                  Producto o marca
                  <input
                    name="query"
                    placeholder="Ej. zapatillas"
                    maxLength={150}
                  />
                </label>
                <div className={s.actions}>
                  <label>
                    Talle
                    <input name="size" placeholder="38 o XL" maxLength={20} />
                  </label>
                  <label>
                    Color
                    <input name="color" placeholder="Blanco" maxLength={40} />
                  </label>
                </div>
                <button className={s.primary}>Buscar productos</button>
              </form>
            )}
          </fieldset>
        </>
      )}
      <p role="status">{busy ? "Verificando…" : status}</p>
      {info?.results?.map((item, i) => (
        <article key={i}>
          <small>
            {item.category} · {item.brand}
          </small>
          <h2>{item.name}</h2>
          <p>
            Transferencia {money(item.transfer)} · Efectivo en local{" "}
            {money(item.cash)}
          </p>
          <p>
            {item.variants
              .map((v) =>
                [v.color, v.size, v.available ? "Disponible" : "A confirmar"]
                  .filter(Boolean)
                  .join(" "),
              )
              .join(" · ")}
          </p>
          <div className={s.actions}>
            <a href={item.url} target="_blank" rel="noreferrer">
              Ver producto ↗
            </a>
            {item.image && (
              <a href={item.image} target="_blank" rel="noreferrer">
                Ver foto ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </article>
  );
}
