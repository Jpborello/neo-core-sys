import type { Metadata } from "next";
import LocalLanding from "@/components/LocalLanding";
import { WHATSAPP_OFICIAL_FAQS } from "@/lib/faqs";
import { REGION_CASES } from "@/lib/solutions";
import { SITE } from "@/lib/site";

const TITLE = "API Oficial de WhatsApp con IA, sin Dejar la App";
const DESCRIPTION =
  "Conectamos el WhatsApp de tu negocio a la API oficial de Meta con un asistente de IA, y seguís usando la app en el celular con el mismo número. Proveedor Tecnológico de WhatsApp Business.";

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
          "Conexión del número de WhatsApp de la empresa a la API oficial de Meta (WhatsApp Business Platform) con un asistente de IA que responde a los clientes, manteniendo el uso de la app WhatsApp Business en el celular (coexistencia). Neo Core Sys es Proveedor Tecnológico de WhatsApp Business.",
        areaServed: [
          { "@type": "Country", name: "Argentina" },
          { "@type": "City", name: "Rosario" },
        ],
      }}
      eyebrow="Proveedor Tecnológico de WhatsApp Business (Meta)"
      title={
        <>
          WhatsApp <em>oficial</em> con IA, sin dejar la app.
        </>
      }
      lead={`Conectamos tu número a la API oficial de Meta y un asistente con IA atiende a tus clientes a toda hora. Vos seguís usando WhatsApp Business en el celular, con tus chats y tus contactos. Probalo ahora: escribinos al ${SITE.phoneDisplay} y te contesta el nuestro.`}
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
            title: "Bots por QR que bloquean números",
            text: "Conectan WhatsApp Web de forma no oficial. Funcionan un tiempo, hasta que Meta detecta el uso automatizado y el número queda bloqueado.",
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
            text: "Somos Proveedor Tecnológico aprobado por Meta. Tu número se conecta por la vía oficial: sin riesgo de bloqueo por usar un asistente.",
          },
          {
            title: "Seguís usando la app",
            text: "Gracias a la coexistencia, el mismo número sigue en WhatsApp Business en tu celular. Ves cada charla y contestás cuando quieras.",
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
