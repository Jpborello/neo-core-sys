import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/caseStudies";
import { SITE, absoluteUrl } from "@/lib/site";
import styles from "./CasoDetail.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Caso de Éxito No Encontrado | Neo Core Sys",
    };
  }

  const pageUrl = absoluteUrl(`/casos-de-exito/${study.slug}`);

  return {
    title: `${study.name}: ${study.title} | Neo Core Sys`,
    description: study.heroSummary,
    keywords: [
      `${study.name} caso de exito`,
      `software ${study.name} rosario`,
      `${study.category} desarrollo software`,
      ...study.stack,
    ],
    alternates: {
      canonical: `/casos-de-exito/${study.slug}`,
    },
    openGraph: {
      title: `${study.name} | Caso de Éxito Neo Core Sys`,
      description: study.heroSummary,
      url: pageUrl,
      siteName: SITE.name,
      locale: "es_AR",
      type: "article",
    },
  };
}

export default async function CasoDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const pageUrl = absoluteUrl(`/casos-de-exito/${study.slug}`);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: study.title,
    description: study.heroSummary,
    url: pageUrl,
    inLanguage: "es-AR",
    datePublished: "2025-10-01",
    dateModified: SITE.lastUpdated,
    author: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/og-image.png"),
      },
    },
    about: {
      "@type": "SoftwareApplication",
      name: study.name,
      applicationCategory: study.category,
      operatingSystem: "Cloud / Web",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: SITE.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Casos de éxito",
        item: absoluteUrl("/casos-de-exito"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: study.name,
        item: pageUrl,
      },
    ],
  };

  return (
    <article className={`container ${styles.article}`}>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />

      <nav className={styles.breadcrumbs} aria-label="Miga de pan">
        <Link href="/">Inicio</Link>
        <span>/</span>
        <Link href="/casos-de-exito">Casos de éxito</Link>
        <span>/</span>
        <span aria-current="page">{study.name}</span>
      </nav>

      <header className={styles.hero}>
        <div className={styles.metaRow}>
          <span className={styles.category}>{study.category}</span>
          <span className={styles.location}>📍 {study.location}</span>
          <span className={styles.location}>🗓️ {study.year}</span>
        </div>

        <h1 className={styles.title}>{study.title}</h1>
        <p className={styles.heroSummary}>{study.heroSummary}</p>
      </header>

      {/* Barra de métricas y resultados clave */}
      <section className={styles.statsBar} aria-label="Resultados destacados">
        {study.metrics.map((m, idx) => (
          <div key={idx} className={styles.statCard}>
            <span className={styles.statVal}>{m.value}</span>
            <span className={styles.statLbl}>{m.label}</span>
            <span className={styles.statDet}>{m.detail}</span>
          </div>
        ))}
      </section>

      {/* Grilla principal: Contenido + Sidebar de especificaciones */}
      <div className={styles.contentGrid}>
        <div className={styles.mainContent}>
          {/* El desafío */}
          <section className={styles.sectionBlock}>
            <h2 className={styles.sectionTitle}>El Desafío Operativo</h2>
            {study.challenge.map((p, idx) => (
              <p key={idx} className={styles.paragraph}>
                {p}
              </p>
            ))}
          </section>

          {/* La solución */}
          <section className={styles.sectionBlock}>
            <h2 className={styles.sectionTitle}>La Solución Desarrollada por Neo Core Sys</h2>
            {study.solution.map((p, idx) => (
              <p key={idx} className={styles.paragraph}>
                {p}
              </p>
            ))}
          </section>

          {/* Entregables */}
          <section className={styles.sectionBlock}>
            <h2 className={styles.sectionTitle}>Módulos y Entregables Clave</h2>
            <ul className={styles.deliverablesList}>
              {study.deliverables.map((item, idx) => (
                <li key={idx} className={styles.deliverableItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Cita testimonial si existe */}
          {study.testimonial && (
            <blockquote className={styles.quoteBlock}>
              <p className={styles.quoteText}>“{study.testimonial.quote}”</p>
              <footer className={styles.quoteAuthor}>
                {study.testimonial.author} · <span className={styles.quoteRole}>{study.testimonial.role}</span>
              </footer>
            </blockquote>
          )}

          {/* Impacto */}
          <section className={styles.sectionBlock}>
            <h2 className={styles.sectionTitle}>Impacto en el Negocio</h2>
            {study.impact.map((p, idx) => (
              <p key={idx} className={styles.paragraph}>
                {p}
              </p>
            ))}
          </section>
        </div>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sideCard}>
            <h3 className={styles.sideTitle}>Ficha del Proyecto</h3>

            <div className={styles.specRow}>
              <span className={styles.specLabel}>Cliente</span>
              <span className={styles.specValue}>{study.client}</span>
            </div>

            <div className={styles.specRow}>
              <span className={styles.specLabel}>Ubicación</span>
              <span className={styles.specValue}>{study.location}</span>
            </div>

            <div className={styles.specRow}>
              <span className={styles.specLabel}>Rubro</span>
              <span className={styles.specValue}>{study.category}</span>
            </div>

            <div className={styles.specRow}>
              <span className={styles.specLabel}>Período</span>
              <span className={styles.specValue}>{study.year}</span>
            </div>

            <div style={{ marginTop: "16px" }}>
              <span className={styles.specLabel}>Stack Tecnológico</span>
              <div className={styles.techPills} style={{ marginTop: "8px" }}>
                {study.stack.map((tech) => (
                  <span key={tech} className={styles.techPill}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.liveBtn}
            >
              Visitar sitio web ↗
            </a>
          </div>

          <div className={styles.sideCard} style={{ backgroundColor: "var(--card)" }}>
            <h3 className={styles.sideTitle}>¿Necesitás algo similar?</h3>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.5, color: "var(--ink-2)", marginBottom: "16px" }}>
              Analizamos los procesos de tu empresa y diseñamos una solución a medida sin comisiones ni limitaciones.
            </p>
            <Link href="/#contacto" className="btn btn--solid" style={{ width: "100%", justifyContent: "center" }}>
              Cotizar proyecto
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
