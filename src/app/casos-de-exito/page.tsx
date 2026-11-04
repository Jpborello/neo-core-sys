import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CASE_STUDIES, getCaseStudiesSchema } from "@/lib/caseStudies";
import { SITE, absoluteUrl } from "@/lib/site";
import styles from "./CasosIndex.module.css";

export const metadata: Metadata = {
  title: "Casos de Éxito y Proyectos Reales | Neo Core Sys",
  description:
    "Conocé nuestros casos de éxito en desarrollo de software a medida, e-commerce mayorista B2B, automatización con agentes de IA y sistemas sindicales en Rosario y Argentina.",
  keywords: [
    "casos de exito software rosario",
    "proyectos desarrollo de software argentina",
    "software a medida ejemplos reales",
    "portfolio software factory rosario",
    "sistemas desarrollados neo core sys",
  ],
  alternates: {
    canonical: "/casos-de-exito",
  },
  openGraph: {
    title: "Casos de Éxito y Proyectos Reales | Neo Core Sys",
    description:
      "Resultados reales y métricas de proyectos desarrollados por Neo Core Sys: ATFAR, El Paquetero, Dulce Valentín, Rey de Reyes y Las Manitos de Mili.",
    url: "/casos-de-exito",
    siteName: SITE.name,
    locale: "es_AR",
    type: "website",
  },
};

export default function CasosDeExitoPage() {
  const schema = getCaseStudiesSchema();

  return (
    <div className={`container ${styles.page}`}>
      <JsonLd data={schema} />

      <header className={styles.hero}>
        <span className={styles.eyebrow}>Portfolio & Resultados de Negocio</span>
        <h1 className={styles.title}>
          Casos de éxito que transforman <em>empresas reales</em>.
        </h1>
        <p className={styles.lead}>
          No mostramos maquetas conceptuales ni diseños que nunca salieron a la luz. Estos son
          sistemas en producción, con miles de usuarios activos, procesos operativos automatizados
          y resultados económicos comprobables.
        </p>
      </header>

      <section className={styles.grid} aria-label="Listado de proyectos y casos de éxito">
        {CASE_STUDIES.map((study) => (
          <article key={study.slug} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.category}>{study.category}</span>
              <span className={styles.year}>{study.year}</span>
            </div>

            <p className={styles.client}>{study.client}</p>
            <h2 className={styles.cardTitle}>
              <Link href={`/casos-de-exito/${study.slug}`}>{study.name}</Link>
            </h2>

            <p className={styles.summary}>{study.heroSummary}</p>

            <div className={styles.metricsRow}>
              {study.metrics.map((metric, i) => (
                <div key={i} className={styles.metricItem}>
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className={styles.metricLabel}>{metric.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.tags}>
              {study.stack.slice(0, 4).map((tech) => (
                <span key={tech} className={styles.tag}>
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className={styles.footerCta}>
        <h2 className={styles.ctaTitle}>¿Querés que tu empresa sea nuestro próximo caso de éxito?</h2>
        <p className={styles.ctaText}>
          Diseñamos soluciones tecnológicas a la medida exacta de tus necesidades operativas.
          Hablemos para analizar tu caso y proyectar una arquitectura sólida y rentable.
        </p>
        <Link href="/#contacto" className="btn btn--solid">
          Iniciar conversación
        </Link>
      </section>
    </div>
  );
}
