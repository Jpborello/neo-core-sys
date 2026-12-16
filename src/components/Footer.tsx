import Link from "next/link";
import { SITE } from "@/lib/site";
import { SOLUTIONS } from "@/lib/solutions";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <p className={styles.logo}>
              neo core<i>.</i>sys
            </p>
            <p className={styles.about}>
              Software house de Rosario. Desarrollamos sistemas a medida, e-commerce mayorista y
              agentes de IA con código propio, arquitectura robusta y diseño cuidado.
            </p>
          </div>

          <nav className={styles.col} aria-label="Navegación del sitio">
            <p className={styles.colTitle}>Navegación</p>
            <ul className={styles.list}>
              <li><Link href="/#servicios">Servicios</Link></li>
              <li><Link href="/casos-de-exito">Casos de éxito</Link></li>
              <li><Link href="/blog">Blog & Artículos</Link></li>
              <li><Link href="/calculadora-costo-software">Calculadora de costos</Link></li>
              <li><Link href="/#tecnologias">Tecnologías</Link></li>
              <li><Link href="/#nosotros">Nosotros</Link></li>
              <li><Link href="/#faq">Preguntas frecuentes</Link></li>
              <li><Link href="/politica-de-privacidad">Política de privacidad</Link></li>
            </ul>
          </nav>

          <nav className={styles.col} aria-label="Soluciones">
            <p className={styles.colTitle}>Soluciones</p>
            <ul className={styles.list}>
              {SOLUTIONS.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
              <li><a href="/llms.txt">Índice para IA (llms.txt)</a></li>
            </ul>
          </nav>

          <address className={styles.col}>
            <p className={styles.colTitle}>Contacto</p>
            <ul className={styles.list}>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE.googleMapsUrl}
                  target="_blank"
                  rel="noopener"
                  title="Ver perfil de Neo Core Sys en Google Maps"
                  style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
                >
                  📍 {SITE.locality}, {SITE.region} (Google Maps)
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className={styles.bottom}>
          <p>
            &copy; {year} {SITE.name}. Todos los derechos reservados.
          </p>
          <p className={styles.status}>
            <span className={styles.dot} aria-hidden="true" /> Hecho a mano en Rosario, Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}
