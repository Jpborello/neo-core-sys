import type { Metadata } from "next";
import LocalLanding from "@/components/LocalLanding";
import { WHATSAPP_OFICIAL_FAQS } from "@/lib/faqs";
import { REGION_CASES } from "@/lib/solutions";
import { SITE } from "@/lib/site";

const TITLE = "API Oficial de WhatsApp con IA, sin Dejar la App";
const DESCRIPTION =
  "Conectá un asistente de IA a la API oficial de Meta. Si tu cuenta es compatible, seguís usando WhatsApp Business con el mismo número y tu equipo puede intervenir.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/whatsapp-api-oficial" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/whatsapp-api-oficial",
    siteName: "Neo Core Sys",
    locale: "es_AR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Neo Core Sys" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function WhatsappApiOficialPage() {
  return (
    <LocalLanding
      path="/whatsapp-api-oficial"
      name="API Oficial de WhatsApp con Asistente de IA"
      breadcrumb="WhatsApp API oficial"
      service={{
        name: "API oficial de WhatsApp Business con asistente de inteligencia artificial y coexistencia",
        serviceType: "Integración de la API oficial de WhatsApp Business",
        description:
          "Conexión del número de WhatsApp de la empresa a la API oficial de Meta (WhatsApp Business Platform) con un asistente de IA que responde a los clientes, con opción de seguir usando la app WhatsApp Business con el mismo número si la cuenta admite coexistencia. Neo Core Sys es Proveedor Tecnológico de WhatsApp Business.",
        areaServed: [
          { "@type": "Country", name: "Argentina" },
          { "@type": "City", name: "Rosario" },
        ],
      }}
      eyebrow="Proveedor Tecnológico de WhatsApp Business (Meta)"
      title={
        <>
          Tu mismo <em>WhatsApp.</em> Vos decidís quién responde.
        </>
      }
      lead={`Si tu cuenta es compatible, conectamos tu número a la API oficial de Meta y seguís usando WhatsApp Business en el celular. El asistente responde las consultas habituales y tu equipo puede tomar la conversación cuando haga falta. Probalo ahora: escribinos al ${SITE.phoneDisplay} y te contesta el nuestro.`}
      whatsappHero="Hola! Quiero un asistente de WhatsApp como este para mi negocio."
      whatsappCta="Hola! Quiero conectar el WhatsApp oficial con IA en mi negocio."
      pains={{
        eyebrow: "El problema",
        title: (
          <>
            Los bots de siempre te hacen <em>elegir</em>
          </>
        ),
        description: "Hasta ahora, poner un asistente en WhatsApp tenía un costo escondido.",
        items: [
          {
            title: "Bots por QR no oficiales",
            text: "Se conectan a WhatsApp Web de forma no oficial y Meta puede restringir el número.",
          },
          {
            title: "Perder la app del celular",
            text: "La API oficial tradicional obligaba a sacar el número de la app: chau chats, chau contactos y a atender todo desde una pantalla nueva.",
          },
          {
            title: "Clientes que esperan",
            text: "Sin asistente, los mensajes de la noche y el fin de semana se contestan tarde, y el cliente ya le compró a otro.",
          },
        ],
      }}
      advantages={{
        eyebrow: "Cómo funciona",
        title: (
          <>
            Lo mejor de los <em>dos mundos</em>
          </>
        ),
        description: "La vía oficial de Meta para el asistente y tu app de siempre para vos.",
        items: [
          {
            title: "Por la API oficial de Meta",
            text: "Tu número se conecta por la API oficial de Meta, sin depender de una sesión de WhatsApp Web.",
          },
          {
            title: "Seguís usando la app",
            text: "Si tu cuenta admite coexistencia, seguís usando el mismo número en WhatsApp Business. Podés leer y responder desde el celular como siempre.",
          },
          {
            title: "Un asistente que sabe de tu negocio",
            text: "Responde con tu información: productos, precios, horarios, turnos o envíos. Muestra \"escribiendo…\", junta mensajes seguidos y contesta natural.",
          },
          {
            title: "Se corre cuando entrás vos",
            text: "Si respondés un chat desde el celular, el asistente deja esa conversación para no pisarte. Y te avisa de cada consulta nueva.",
          },
        ],
      }}
      cases={{
        eyebrow: "Funcionando hoy",
        linkLabel: "Ver dónde funciona",
        title: (
          <>
            Probalo en <em>vivo</em>
          </>
        ),
        description: "El WhatsApp de Neo Core Sys funciona así. Y nuestros bots de ventas ya atienden clientes reales.",
        items: [
          {
            pill: "En vivo · WhatsApp oficial con IA",
            name: "El WhatsApp de Neo Core Sys",
            text: "Escribinos y te contesta nuestro asistente por la API oficial de Meta, mientras seguimos usando la app en el celular. Es exactamente lo que instalamos en tu negocio.",
            url: SITE.whatsapp,
            cta: `Escribir al ${SITE.phoneDisplay} ↗`,
          },
          REGION_CASES.bot,
        ],
      }}
      faq={{
        title: (
          <>
            Dudas sobre el WhatsApp <em>oficial</em>
          </>
        ),
        description: "Lo que suelen preguntar los negocios antes de conectar su número.",
        items: WHATSAPP_OFICIAL_FAQS,
      }}
      cta={{
        title: (
          <>
            Conectá tu WhatsApp en <em>minutos</em>
          </>
        ),
        text: "Contanos de qué es tu negocio y qué te preguntan los clientes. Armamos el asistente y te pasamos el link para conectar tu número.",
      }}
    />
  );
}
