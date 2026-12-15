import Image from "next/image";
import { CLIENTS } from "@/lib/clients";
import styles from "./ClientLogos.module.css";

/**
 * Carrusel infinito de logos de clientes (CSS puro, sin JS). La lista se
 * duplica para que el loop no tenga corte; la copia queda fuera del árbol de
 * accesibilidad y del orden de tabulación. Se pausa al pasar el mouse o al
 * enfocar un logo con el teclado.
 */
export default function ClientLogos() {
  const loop = [...CLIENTS, ...CLIENTS];

  return (
    <section className={styles.wrap} aria-labelledby="clientes-title">
      <p id="clientes-title" className={styles.label}>
        Empresas que confían en Neo Core Sys
      </p>
      <label className={styles.pause}>
        <input type="checkbox" /> Pausar movimiento
      </label>
      <div className={styles.viewport}>
        <ul className={styles.track}>
          {loop.map((client, index) => {
            const copy = index >= CLIENTS.length;
            return (
              <li key={`${client.name}-${index}`} aria-hidden={copy || undefined}>
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener"
                  className={styles.card}
                  tabIndex={copy ? -1 : undefined}
                  aria-label={`${client.name}, ${client.kind}: ver el sitio`}
                >
                  <span className={styles.logo}>
                    <Image
                      src={client.logo}
                      alt=""
                      fill
                      sizes={`${client.logoWidth ?? 140}px`}
                      loading={index < 6 ? "eager" : "lazy"}
                    />
                  </span>
                  <span className={styles.name}>{client.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
