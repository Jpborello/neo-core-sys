import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CostCalculator from "@/components/CostCalculator";
import JsonLd from "@/components/JsonLd";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog";
import { SITE, absoluteUrl } from "@/lib/site";
import styles from "./BlogDetail.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Artículo No Encontrado | Neo Core Sys",
    };
  }

  const pageUrl = absoluteUrl(`/blog/${post.slug}`);

  return {
    // absolute: evita que el template del layout agregue "| Neo Core Sys" otra vez.
    title: { absolute: `${post.seoTitle ?? post.title} | Neo Core Sys` },
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: post.description,
      url: pageUrl,
      siteName: SITE.name,
      locale: "es_AR",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const pageUrl = absoluteUrl(`/blog/${post.slug}`);

  const postSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: pageUrl,
    inLanguage: "es-AR",
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
      url: post.author.url,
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
    keywords: post.keywords.join(", "),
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
        name: "Blog",
        item: absoluteUrl("/blog"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: pageUrl,
      },
    ],
  };

  return (
    <article className={`container ${styles.article}`}>
      <JsonLd data={[postSchema, breadcrumbSchema]} />

      <nav className={styles.breadcrumbs} aria-label="Miga de pan">
        <Link href="/">Inicio</Link>
        <span>/</span>
        <Link href="/blog">Blog</Link>
        <span>/</span>
        <span aria-current="page">{post.category}</span>
      </nav>

      <header className={styles.header}>
        <div className={styles.metaRow}>
          <span className={styles.category}>{post.category}</span>
          <span className={styles.readTime}>⏱️ {post.readTime}</span>
          <span className={styles.date}>Actualizado el {post.updatedAt}</span>
        </div>

        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.subtitle}>{post.subtitle}</p>

        <div className={styles.authorCard}>
          <div className={styles.authorInfo}>
            <span className={styles.authorName}>Escrito por {post.author.name}</span>
            <span className={styles.authorRole}>{post.author.role} en Neo Core Sys</span>
          </div>
        </div>
      </header>

      <div className={styles.contentGrid}>
        {/* Cuerpo del post */}
        <div className={styles.postBody}>
          {post.sections.map((section) => (
            <section key={section.id} id={section.id} className={styles.section}>
              <h2 className={styles.sectionTitle}>{section.title}</h2>

              {section.content.map((p, idx) => (
                <p key={idx} className={styles.paragraph}>
                  {p}
                </p>
              ))}

              {section.list && (
                <ul className={styles.list}>
                  {section.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        {section.table.headers.map((th, idx) => (
                          <th key={idx}>{th}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((td, cIdx) => (
                            <td key={cIdx}>{td}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.calculator && (
                <div className={styles.calculator}>
                  <p className={styles.calloutTitle}>Calculá el costo de tu proyecto</p>
                  <CostCalculator id="calculadora" compact />
                </div>
              )}

              {section.callout && (
                <aside className={styles.callout}>
                  <p className={styles.calloutTitle}>{section.callout.title}</p>
                  <p className={styles.calloutText}>{section.callout.text}</p>
                </aside>
              )}
            </section>
          ))}
        </div>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <nav className={styles.tocCard} aria-label="Tabla de contenidos">
            <h3 className={styles.tocTitle}>En este artículo</h3>
            <ul className={styles.tocList}>
              {post.tableOfContents.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={styles.tocLink}>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.ctaCard}>
            <h3 className={styles.tocTitle}>¿Conversamos?</h3>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.5, color: "var(--ink-2)", marginBottom: "16px" }}>
              Desarrollamos sistemas de software a medida, e-commerce mayorista y agentes autónomos de IA.
            </p>
            <Link href="/#contacto" className="btn btn--solid" style={{ width: "100%", justifyContent: "center" }}>
              Contactar a Neo Core Sys
            </Link>
            {post.service && (
              <p style={{ marginTop: "16px", fontSize: "0.95rem" }}>
                <Link href={post.service.href} className="link-u">
                  {post.service.label}
                </Link>
              </p>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}

