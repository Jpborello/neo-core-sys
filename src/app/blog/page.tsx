import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { BLOG_POSTS, getBlogListSchema } from "@/lib/blog";
import { SITE, absoluteUrl } from "@/lib/site";
import styles from "./BlogIndex.module.css";

export const metadata: Metadata = {
  title: "Blog de Tecnología, Software a Medida e IA | Neo Core Sys",
  description:
    "Artículos técnicos, guías de presupuesto y análisis sobre desarrollo de software a medida, e-commerce mayorista, agentes de inteligencia artificial y migración cloud en Argentina.",
  keywords: [
    "blog desarrollo de software rosario",
    "articulos tecnologia pymes argentina",
    "cuanto cuesta software a medida",
    "software a medida vs saas",
    "agentes ia empresas argentina",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog de Tecnología y Software a Medida | Neo Core Sys",
    description:
      "Publicaciones técnicas y estratégicas para directores y líderes de empresas que buscan modernizar su operación con software propio.",
    url: "/blog",
    siteName: SITE.name,
    locale: "es_AR",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const schema = getBlogListSchema();

  return (
    <div className={`container ${styles.page}`}>
      <JsonLd data={schema} />

      <header className={styles.hero}>
        <span className={styles.eyebrow}>Blog & Divulgación Técnica</span>
        <h1 className={styles.title}>
          Ingeniería de software explicada para <em>líderes de empresas</em>.
        </h1>
        <p className={styles.lead}>
          Escribimos sobre lo que construimos todos los días: costos reales de desarrollo en
          Argentina, arquitectura cloud, modernización de sistemas obsoletos y agentes de IA
          aplicados al comercio y la industria.
        </p>
      </header>

      <section className={styles.grid} aria-label="Listado de artículos del blog">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className={styles.articleCard}>
            <div className={styles.cardMeta}>
              <span className={styles.category}>{post.category}</span>
              <span className={styles.readTime}>{post.readTime}</span>
            </div>

            <h2 className={styles.postTitle}>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>

            <p className={styles.description}>{post.description}</p>

            <footer className={styles.cardFooter}>
              <span className={styles.author}>Por {post.author.name}</span>
              <span className={styles.readLink}>Leer artículo →</span>
            </footer>
          </article>
        ))}
      </section>
    </div>
  );
}
