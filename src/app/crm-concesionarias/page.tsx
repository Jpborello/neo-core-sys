import type { Metadata } from "next";
import LocalLanding from "@/components/LocalLanding";
import { CRM_FAQS } from "@/lib/faqs";
import { REGION_CASES } from "@/lib/solutions";

const TITLE = "CRM para Concesionarias con WhatsApp e IA";
const DESCRIPTION =
  "CRM para concesionarias y agencias de autos: tablero de leads, bot de WhatsApp con IA que avisa al vendedor, inventario, tasación de usados y postventa. Mirá la demo.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/crm-concesionarias" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/crm-concesionarias",
    siteName: "Neo Core Sys",
    locale: "es_AR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Neo Core Sys" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function CrmConcesionariasPage() {
  return (
    <LocalLanding
      path="/crm-concesionarias"
      name="CRM para Concesionarias de Autos"
      breadcrumb="CRM para concesionarias"
      service={{
        name: "CRM para concesionarias y agencias de autos",
        serviceType: "Desarrollo de CRM para concesionarias",
        description:
          "CRM para concesionarias y agencias de autos con tablero de leads por etapa de venta, bot de WhatsApp con IA, inventario, tasación de usados, rentabilidad y postventa.",
        areaServed: [
          { "@type": "Country", name: "Argentina" },
          { "@type": "City", name: "Rosario" },
        ],
      }}
      eyebrow="CRM · Concesionarias y agencias de autos"
      title={
        <>
          CRM para <em>concesionarias</em> de autos.
        </>
      }
      lead="Todas las consultas de tu agencia en un solo tablero. Un bot con IA atiende al interesado por WhatsApp, anota qué auto busca y si quiere financiar, y le pasa el lead completo al vendedor."
      whatsappHero="Hola! Tengo una concesionaria y quiero ver la demo del CRM."
      whatsappCta="Hola! Quiero coordinar una reunion por el CRM para concesionarias."
      screenshot={{
        src: "/capturas/crm-concesionarias-whatsapp-ia.jpg",
        width: 1568,
        height: 736,
        alt: "Pantalla de chats del CRM para concesionarias: el bot de IA responde a un cliente y envía al vendedor el aviso de un nuevo lead con el auto y la forma de pago",
        caption: "Pantalla de la demo, con datos de prueba: el bot atiende, junta los datos y avisa al vendedor.",
      }}
      pains={{
        eyebrow: "El problema",
        title: (
          <>
            Dónde se pierden las <em>ventas</em>
          </>
        ),
        description: "Las consultas llegan por todos lados y a toda hora. Sin un sistema, muchas quedan sin respuesta.",
        items: [
          {
            title: "Leads que se enfrían",
            text: "El interesado escribe a la noche o un domingo, nadie contesta y para el lunes ya está hablando con otra agencia.",
          },
          {
            title: "Cada vendedor con su WhatsApp",
            text: "Las conversaciones quedan en los celulares del equipo. Si un vendedor falta o se va, se pierde el historial de sus clientes.",
          },
          {
            title: "Stock y números en planillas",
            text: "Autos vendidos que siguen publicados, tasaciones anotadas a mano y ninguna forma rápida de ver cuánto deja cada unidad.",
          },
        ],
      }}
      advantages={{
        eyebrow: "Qué incluye",
        title: (
          <>
            Del primer mensaje a la <em>entrega</em>
          </>
        ),
        description: "Módulos pensados para el trabajo diario de una agencia. Podés arrancar con algunos y sumar el resto después.",
        items: [
          {
            title: "Tablero de leads",
            text: "Cada consulta avanza por etapas, de \"sin asignar\" a \"vendido\", con su auto y su vendedor. El sistema marca las que llevan más de una hora sin atención.",
          },
          {
            title: "Bot de WhatsApp con IA",
            text: "Atiende a toda hora, registra el auto de interés y la forma de pago, y le avisa al vendedor. Después se pausa para que siga una persona.",
          },
          {
            title: "Inventario y tasaciones",
            text: "Stock de unidades, tasación y peritaje de usados, y fichas para el parabrisas con código QR.",
          },
          {
            title: "Vendedores, rentabilidad y postventa",
            text: "Vista de gerente con todo el equipo, costos y rentabilidad por unidad, y seguimiento del cliente después de la venta.",
          },
        ],
      }}
      cases={{
        eyebrow: "Miralo funcionando",
        linkLabel: "Ver la demo",
        title: (
          <>
            Probá la <em>demo</em>
          </>
        ),
        description: "Una concesionaria de ejemplo para recorrer, y un bot de ventas nuestro que ya trabaja con clientes reales.",
        items: [REGION_CASES.concesionaria, REGION_CASES.bot],
      }}
      faq={{
        title: (
          <>
            Dudas sobre el CRM para <em>concesionarias</em>
          </>
        ),
        description: "Lo que suelen preguntar las agencias antes de empezar.",
        items: CRM_FAQS,
      }}
      cta={{
        title: (
          <>
            Te lo mostramos con <em>tu agencia</em>
          </>
        ),
        text: "Contanos cuántos vendedores son y cómo manejan hoy las consultas. Te mostramos el sistema en una reunión online sin cargo.",
      }}
    />
  );
}
