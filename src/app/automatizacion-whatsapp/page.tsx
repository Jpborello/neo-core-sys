import type { Metadata } from "next";
import LocalLanding from "@/components/LocalLanding";
import { WHATSAPP_FAQS } from "@/lib/faqs";
import { REGION_CASES } from "@/lib/solutions";

const TITLE = "Automatización de WhatsApp con IA para Ventas";
const DESCRIPTION =
  "Automatizá las ventas por WhatsApp con un bot de IA conectado a tu stock y tus precios. Responde a toda hora, arma el pedido y deriva a un vendedor cuando hace falta.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/automatizacion-whatsapp" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/automatizacion-whatsapp",
    siteName: "Neo Core Sys",
    locale: "es_AR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Neo Core Sys" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function AutomatizacionWhatsappPage() {
  return (
    <LocalLanding
      path="/automatizacion-whatsapp"
      name="Automatización de WhatsApp con IA para Ventas"
      breadcrumb="Automatización de WhatsApp"
      service={{
        name: "Automatización de ventas por WhatsApp con inteligencia artificial",
        serviceType: "Automatización de WhatsApp con IA",
        description:
          "Bots de WhatsApp y chat web con inteligencia artificial conectados al catálogo, el stock y los precios de la empresa, con armado de pedidos, derivación a vendedores y panel único de conversaciones.",
        areaServed: [
          { "@type": "Country", name: "Argentina" },
          { "@type": "City", name: "Rosario" },
        ],
      }}
      eyebrow="WhatsApp + IA · Ventas y atención"
      title={
        <>
          Automatización de <em>WhatsApp</em> con IA para vender más.
        </>
      }
      lead="Un asistente que conoce tu catálogo, tu stock y tus precios. Responde a toda hora, ayuda al cliente a armar el pedido y le deja a tu equipo las conversaciones que necesitan una persona."
      whatsappHero="Hola! Quiero automatizar el WhatsApp de mi empresa con IA."
      whatsappCta="Hola! Quiero coordinar una reunion para automatizar WhatsApp con IA."
      screenshot={{
        src: "/capturas/bot-whatsapp-ia-el-paquetero.jpg",
        width: 1568,
        height: 782,
        alt: "Panel de El Paquetero con las conversaciones y las respuestas del bot de IA sobre compra mínima y sucursales",
        caption: "El panel de El Paquetero: el bot responde sobre compra mínima y sucursales. Los nombres de los clientes están difuminados.",
      }}
      pains={{
        eyebrow: "El problema",
        title: (
          <>
            WhatsApp vende, hasta que <em>no das abasto</em>
          </>
        ),
        description: "Cuando el volumen crece, contestar a mano se convierte en el cuello de botella del negocio.",
        items: [
          {
            title: "Las mismas preguntas todo el día",
            text: "Precio, talle, stock, envío, horarios. Tu equipo pasa horas respondiendo lo mismo en lugar de cerrar ventas.",
          },
          {
            title: "Mensajes fuera de horario",
            text: "Muchos clientes escriben cuando el local ya cerró. Si nadie contesta, le compran al primero que responde.",
          },
          {
            title: "Bots que espantan",
            text: "Los menús de \"marcá 1, marcá 2\" no entienden lo que pide el cliente, y el cliente se cansa antes de llegar a la respuesta.",
          },
        ],
      }}
      advantages={{
        eyebrow: "Cómo funciona",
        title: (
          <>
            Un bot conectado a <em>tu negocio</em>
          </>
        ),
        description: "La diferencia está en los datos: el bot trabaja con la información de tu sistema, no con respuestas genéricas.",
        items: [
          {
            title: "Responde con datos reales",
            text: "Consulta productos, precios, talles, colores y stock de tu base de datos antes de contestar.",
          },
          {
            title: "Arma el pedido",
            text: "Agrega y quita productos del carrito durante la charla, y al final envía un link para que el cliente revise, confirme y pague.",
          },
          {
            title: "Sabe cuándo derivar",
            text: "Si el cliente pide hablar con alguien, o manda un audio o una foto, la conversación queda para tu equipo.",
          },
          {
            title: "Todo en un solo panel",
            text: "WhatsApp y el chat de tu web en la misma bandeja. Podés leer, responder y apagar el bot chat por chat.",
          },
        ],
      }}
      cases={{
        title: (
          <>
            Bots que ya están <em>trabajando</em>
          </>
        ),
        description: "Un mayorista textil que lo usa todos los días y una demo para concesionarias.",
        items: [REGION_CASES.bot, REGION_CASES.concesionaria],
      }}
      faq={{
        title: (
          <>
            Dudas sobre automatizar <em>WhatsApp</em>
          </>
        ),
        description: "Lo que conviene saber antes de poner un bot a atender clientes.",
        items: WHATSAPP_FAQS,
      }}
      cta={{
        title: (
          <>
            Contanos qué te <em>preguntan</em> todos los días
          </>
        ),
        text: "Con eso te decimos qué se puede automatizar, qué conviene que siga atendiendo una persona y cuánto costaría.",
      }}
    />
  );
}
