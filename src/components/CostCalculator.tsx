"use client";

import { useState } from "react";
import {
  EXTRAS,
  SELECCION_INICIAL,
  TAMANOS,
  TIPOS,
  calcular,
  formatoUsd,
  type Seleccion,
} from "@/lib/cotizador";
import { whatsappLink } from "@/lib/site";
import styles from "./CostCalculator.module.css";

/**
 * Calculadora de costo orientativo. El HTML inicial ya trae un resultado
 * (selección por defecto), así se ve completo aunque el JS todavía no cargó.
 */
export default function CostCalculator({ id = "calculadora", compact = false }: { id?: string; compact?: boolean }) {
  const [sel, setSel] = useState<Seleccion>(SELECCION_INICIAL);
  const r = calcular(sel);
  const extrasDisponibles = EXTRAS.filter((e) => !e.noAplicaA?.includes(sel.tipo));

  const toggleExtra = (extraId: string) =>
    setSel((s) => ({
      ...s,
      extras: s.extras.includes(extraId) ? s.extras.filter((x) => x !== extraId) : [...s.extras, extraId],
    }));

  const mensaje =
    `Hola! Usé la calculadora de la web. Quiero: ${r.tipo.label} (tamaño ${r.tamano.label.toLowerCase()})` +
    (r.extras.length ? `, con ${r.extras.map((e) => e.label).join(", ")}` : "") +
    (sel.urgente ? ", con urgencia" : "") +
    `. Me dio entre ${formatoUsd(r.min)} y ${formatoUsd(r.max)}. ¿Coordinamos para cotizarlo?`;

  return (
    <div id={id} className={compact ? `${styles.calc} ${styles.compact}` : styles.calc}>
      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <fieldset className={styles.step}>
          <legend className={styles.legend}>
            <span className={styles.num}>1</span> ¿Qué querés hacer?
          </legend>
          <div className={styles.options}>
            {TIPOS.map((t) => (
              <label key={t.id} className={styles.option}>
                <input
                  type="radio"
                  name={`${id}-tipo`}
                  value={t.id}
                  checked={sel.tipo === t.id}
                  onChange={() => setSel((s) => ({ ...s, tipo: t.id }))}
                />
                <span className={styles.optionBody}>
                  <span className={styles.optionLabel}>{t.label}</span>
                  <span className={styles.optionHint}>{t.ejemplo}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.step}>
          <legend className={styles.legend}>
            <span className={styles.num}>2</span> ¿Qué tamaño tiene?
          </legend>
          <div className={`${styles.options} ${styles.options3}`}>
            {TAMANOS.map((t) => (
              <label key={t.id} className={styles.option}>
                <input
                  type="radio"
                  name={`${id}-tamano`}
                  value={t.id}
                  checked={sel.tamano === t.id}
                  onChange={() => setSel((s) => ({ ...s, tamano: t.id }))}
                />
                <span className={styles.optionBody}>
                  <span className={styles.optionLabel}>{t.label}</span>
                  <span className={styles.optionHint}>{t.detalle}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.step}>
          <legend className={styles.legend}>
            <span className={styles.num}>3</span> ¿Con qué se tiene que conectar?
          </legend>
          <div className={styles.checks}>
            {extrasDisponibles.map((e) => (
              <label key={e.id} className={styles.check}>
                <input type="checkbox" checked={sel.extras.includes(e.id)} onChange={() => toggleExtra(e.id)} />
                <span>{e.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.step}>
          <legend className={styles.legend}>
            <span className={styles.num}>4</span> ¿Para cuándo lo necesitás?
          </legend>
          <div className={`${styles.options} ${styles.options2}`}>
            {[
              { v: false, label: "Sin apuro", hint: "Los tiempos normales del proyecto" },
              { v: true, label: "Urgente", hint: "Menos semanas, con un recargo" },
            ].map((o) => (
              <label key={o.label} className={styles.option}>
                <input
                  type="radio"
                  name={`${id}-urgencia`}
                  checked={sel.urgente === o.v}
                  onChange={() => setSel((s) => ({ ...s, urgente: o.v }))}
                />
                <span className={styles.optionBody}>
                  <span className={styles.optionLabel}>{o.label}</span>
                  <span className={styles.optionHint}>{o.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      <aside className={styles.result} aria-live="polite">
        <p className={styles.resultEyebrow}>Inversión estimada</p>
        <p className={styles.price}>
          {formatoUsd(r.min)} <span className={styles.dash}>a</span> {formatoUsd(r.max)}
        </p>
        <p className={styles.weeks}>
          Entre {r.semanasMin} y {r.semanasMax} semanas
        </p>

        <ul className={styles.trust}>
          <li>
            <strong>Pagás solo cuando ves avances.</strong> Cero anticipo: cada etapa se abona recién cuando la
            ves funcionando.
          </li>
          <li>Solo se adelanta el dominio y el servidor, que son costos de terceros.</li>
          <li>El presupuesto exacto sale de una reunión de relevamiento, sin cargo.</li>
        </ul>

        <a href={whatsappLink(mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn--solid">
          Pedir mi presupuesto por WhatsApp
        </a>
        <p className={styles.note}>Estimación orientativa en dólares. No es un presupuesto cerrado.</p>
      </aside>
    </div>
  );
}
