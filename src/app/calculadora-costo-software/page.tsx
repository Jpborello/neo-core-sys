import type { Metadata } from "next";
import Link from "next/link";
import CostCalculator from "@/components/CostCalculator";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { COSTOS_FAQS, faqJsonLd } from "@/lib/faqs";
import { SITE, absoluteUrl, whatsappLink } from "@/lib/site";
import shared from "@/components/Landing.module.css";

const PATH = "/calculadora-costo-software";
const PAGE_URL = absoluteUrl(PATH);
const TITLE = "Calculadora: ¿Cuánto cuesta tu software a medida?";
const DESCRIPTION =
  "Calculá en 4 pasos cuánto cuesta tu web, tienda online, sistema de gestión, app o bot con IA, y en cuántas semanas está. Sin anticipo: pagás solo cuando ves avances.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "calculadora costo software",
    "cuanto cuesta un software a medida",
    "cuanto cuesta una pagina web argentina",
    "presupuesto desarrollo software",
    "precio sistema de gestion a medida",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: "Neo Core Sys",
    locale: "es_AR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Neo Core Sys" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

const PASOS = [
  {
    tag: "Paso 1",
    title: "Presupuesto sin cargo",
    text: "Nos reunimos, vemos cómo trabaja tu negocio y te pasamos el presupuesto dividido en etapas cortas, con el precio de cada una.",
  },
  {
    tag: "Paso 2",
    title: "Ves el avance funcionando",
    text: "Al terminar cada etapa te mostramos lo que hicimos funcionando, en un link de prueba. Lo usás, lo revisás y nos pedís ajustes.",
  },
  {
    tag: "Paso 3",
    title: "Recién ahí pagás",
    text: "Abonás esa etapa cuando la viste y te convence. Sin anticipo: solo se adelanta el dominio y el servidor, que son costos de terceros.",
  },
];

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "es-AR",
      isPartOf: { "@id": absoluteUrl("/#website") },
      dateModified: SITE.lastUpdated,
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Calculadora de costos", item: PAGE_URL },
      ],
    },
    { "@id": `${PAGE_URL}#faq`, ...faqJsonLd(COSTOS_FAQS) },
  ],
};

export default function CalculadoraPage() {
  return (
    <>
      <JsonLd data={graph} />

      <section className={shared.hero} aria-labelledby="titulo">
        <div className="container">
          <div className={shared.heroInner}>
            <p className="eyebrow">Calculadora de costos · Sin anticipo</p>
            <h1 id="titulo" className={shared.title}>
              ¿Cuánto cuesta tu <em>software</em>? Calculalo en 4 pasos.
            </h1>
            <p className={shared.lead}>
              Elegí qué querés hacer, el tamaño y con qué se tiene que conectar. Te mostramos un rango
              de inversión en dólares y cuántas semanas lleva. Y si avanzamos, no pagás nada por
              adelantado: cada etapa se abona recién cuando la ves funcionando.
            </p>
          </div>
        </div>
      </section>

      <section className={shared.section} aria-label="Calculadora" style={{ paddingTop: "clamp(28px, 4vw, 44px)" }}>
        <div className="container">
          <CostCalculator />
        </div>
      </section>

      <section className={shared.section} aria-labelledby="pago-title">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow" data-n="01">
              Cómo pagás
            </p>
            <h2 id="pago-title" className="section-title">
              Pagás solo cuando ves <em>avances</em>
            </h2>
            <p className="section-desc">
              Invertir en un sistema da miedo cuando no sabés qué vas a recibir. Por eso no pedimos
              anticipo: vas viendo el proyecto funcionar y pagás cada etapa a medida que avanza.
            </p>
          </header>

          <ul className={shared.grid}>
            {PASOS.map((p) => (
              <li key={p.title} className={shared.card}>
                <span className={shared.cardTag}>{p.tag}</span>
                <h3 className={shared.cardTitle}>{p.title}</h3>
                <p className={shared.cardText}>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FAQ
        items={COSTOS_FAQS}
        group="faq-costos"
        eyebrow="Preguntas frecuentes"
        n="02"
        title={
          <>
            Dudas sobre <em>costos</em> y pagos
          </>
        }
        description="Lo que más nos preguntan antes de arrancar un proyecto."
      />

      <section className={shared.section} aria-labelledby="cta-title">
        <div className="container">
          <div className={shared.cta}>
            <h2 id="cta-title" className={shared.ctaTitle}>
              ¿Querés el número <em>exacto</em>?
            </h2>
            <p className={shared.ctaText}>
              Contanos tu idea y en una reunión sin cargo armamos el presupuesto por etapas. Si querés
              entender en detalle qué define el precio, leé nuestra{" "}
              <Link href="/blog/cuanto-cuesta-desarrollar-un-software-a-medida-en-argentina" style={{ color: "#f3efe6", textDecoration: "underline" }}>
                guía de costos de software en Argentina
              </Link>
              .
            </p>
            <a
              href={whatsappLink("Hola! Vengo de la calculadora de costos y quiero un presupuesto.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--solid"
            >
              Pedir presupuesto por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
