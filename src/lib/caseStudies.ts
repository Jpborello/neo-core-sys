import { absoluteUrl } from "./site";

export interface CaseStudyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  name: string;
  client: string;
  title: string;
  heroSummary: string;
  category: "Gestión & Sistemas" | "E-commerce & IA" | "E-commerce Mayorista" | "SEO Local & Turnos";
  location: string;
  year: string;
  challenge: string[];
  solution: string[];
  deliverables: string[];
  impact: string[];
  metrics: CaseStudyMetric[];
  stack: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  liveUrl: string;
  look: {
    bar: string;
    block: string;
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "atfar-gestion-gremial",
    name: "ATFAR Gremial",
    client: "Asociación de Trabajadores de Farmacia de Rosario",
    title: "Plataforma integral de gestión sindical, declaraciones juradas y recaudación para ATFAR Rosario",
    heroSummary:
      "Digitalizamos por completo el circuito operativo del gremio de farmacias: desde la liquidación y cobro de declaraciones juradas mensuales hasta el padrón masivo y la bolsa de trabajo en tiempo real.",
    category: "Gestión & Sistemas",
    location: "Rosario, Santa Fe",
    year: "2025 - 2026",
    challenge: [
      "La Asociación de Trabajadores de Farmacia de Rosario gestiona cientos de farmacias empleadoras en toda la circunscripción. Históricamente, el proceso de declaraciones juradas de aportes sindicales (cuota gremial, fondo asistencial, seguros) implicaba planillas manuales, cruces bancarios tediosos y semanas de retraso en la conciliación.",
      "Además, la comunicación con farmacias y empleados dependía de gestiones presenciales o telefónicas desarticuladas, sin trazabilidad de expedientes, estados de deuda ni historial de pagos auditable.",
    ],
    solution: [
      "Diseñamos y desarrollamos desde cero una plataforma web corporativa con Next.js (App Router), TypeScript y arquitectura cloud de alta seguridad con control granular de roles y permisos.",
      "Desarrollamos un módulo de autogestión para farmacias empleadoras donde cargan nóminas de personal, calculan alícuotas automáticamente según las escalas salariales vigentes y emiten la declaración jurada con código de barra y botón de pago digital.",
      "Integramos la pasarela Plus Pagos con webhooks bidireccionales para conciliación automática e inmediata, generando comprobantes fiscales y recibos oficiales al instante.",
      "Incorporamos un panel de administración gremial con padrón de afiliados activo, módulo de sorteos transparentes con verificación digital, bolsa de empleo farmacéutico con preselección de CVs y mapa georreferenciado de farmacias.",
    ],
    deliverables: [
      "Portal autogestivo para farmacias empleadoras (cálculo de aportes y generación de DDJJ).",
      "Pasarela de pago online con Plus Pagos y conciliación automática vía webhooks.",
      "Panel de administración central con control de roles, auditoría y reportes contables.",
      "Módulo de padrón sindical, escalas salariales descargables y bolsa laboral.",
      "Infraestructura escalable con 0 caída de servicio en días pico de vencimientos.",
    ],
    impact: [
      "100% de digitalización en el pago y presentación de declaraciones juradas sindicales.",
      "Reducción del 95% del tiempo administrativo dedicado a la conciliación de transferencias.",
      "Acceso 24/7 para farmacias empleadoras y afiliados desde cualquier dispositivo.",
    ],
    metrics: [
      { value: "100%", label: "Declaraciones digitales", detail: "Cero papel y trámite presencial" },
      { value: "29+", label: "Vistas y módulos", detail: "Arquitectura integral Next.js" },
      { value: "< 1s", label: "Conciliación de pagos", detail: "Acreditación instantánea por webhook" },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Plus Pagos API",
      "PostgreSQL",
      "Lucide Icons",
    ],
    testimonial: {
      quote:
        "Neo Core Sys transformó la operativa administrativa de ATFAR. Pasamos de semanas de papeles y demoras a un sistema ágil y transparente que le facilitó la vida tanto a las farmacias como a nuestro personal gremial.",
      author: "Comisión Directiva ATFAR",
      role: "Asociación de Trabajadores de Farmacia de Rosario",
    },
    liveUrl: "https://www.atfar.com.ar/",
    look: { bar: "#2f6f8f", block: "#d6e3ea" },
  },
  {
    slug: "el-paquetero-ecommerce-erp-ia",
    name: "El Paquetero",
    client: "El Paquetero Mayorista Textil",
    title: "E-commerce mayorista B2B, Mini ERP y Agente de Inteligencia Artificial con cierre de ventas autónomo",
    heroSummary:
      "Plataforma integral para mayorista textil con miles de productos en catálogo, sincronización de stock de depósitos y un bot autónomo con IA que atiende clientes y cierra ventas completas.",
    category: "E-commerce & IA",
    location: "Rosario, Argentina",
    year: "2025 - 2026",
    challenge: [
      "El Paquetero maneja una rotación masiva de stock textil con revendedores de todo el país pidiendo cotizaciones, fotos y disponibilidades continuamente por WhatsApp.",
      "El equipo comercial quedaba desbordado durante las madrugadas y fines de semana. Las demoras en responder consultas de stock provocaban la fuga de compradores hacia la competencia en menos de 10 minutos.",
    ],
    solution: [
      "Desarrollamos una plataforma web ultraveloz en Next.js con catálogo mayorista reactivo, buscador predictivo y mini ERP integrado para control de depósitos y lotes.",
      "Diseñamos e implementamos un agente autónomo de inteligencia artificial conectado en tiempo real a la base de datos de stock y sincronizado con WhatsApp Business API.",
      "El agente comprende solicitudes en lenguaje natural ('tenés en talle 3 en azul?', 'cuánto me queda el bulto de 10 unidades?'), consulta disponibilidad al instante, genera el carrito y envía el link de pago o comprobante de compra.",
      "Aplicamos optimización GEO (Generative Engine Optimization) para que los motores de IA generativa (ChatGPT, Copilot, Perplexity) citen a la tienda como referencia del rubro textil mayorista.",
    ],
    deliverables: [
      "Tienda mayorista B2B con catálogo optimizado y navegación fluida.",
      "Mini ERP logístico de gestión de stock por depósito físico y reserva preventiva.",
      "Agente de IA autónomo para WhatsApp con lógica comercial y conexión directa a la base de datos.",
      "Estrategia GEO y posicionamiento orgánico en motores de búsqueda.",
    ],
    impact: [
      "Primeras ventas 100% autónomas cerradas por el agente de IA sin intervención de un operador humano.",
      "Tiempo de primera respuesta reducido a menos de 1 segundo (Speed-to-Lead inmediato).",
      "Indexación destacada y citado orgánico en respuestas de motores de IA generativa.",
    ],
    metrics: [
      { value: "< 1s", label: "Tiempo de respuesta", detail: "Atención inmediata 24 horas" },
      { value: "100%", label: "Ventas autónomas", detail: "Cierre de pedidos de punta a punta" },
      { value: "30 días", label: "Hasta cita en ChatGPT", detail: "Optimización GEO verificada" },
    ],
    stack: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "OpenAI API",
      "WhatsApp Cloud API",
      "Tailwind CSS",
      "Docker",
    ],
    testimonial: {
      quote:
        "Tener un bot que realmente sepa cuánto stock nos queda y que cierre la venta solo a las 3 de la mañana cambió el modelo de negocio. La velocidad de la web y del bot es una ventaja competitiva brutal.",
      author: "Equipo El Paquetero",
      role: "Dirección Comercial",
    },
    liveUrl: "https://www.elpaquetero.com.ar/",
    look: { bar: "#f97316", block: "#f6dcc4" },
  },
  {
    slug: "dulce-valentin-ecommerce-mayorista",
    name: "Dulce Valentín",
    client: "Dulce Valentín Indumentaria & Calzado",
    title: "E-commerce mayorista B2B de alto tráfico con Club de Revendedoras para todo el país",
    heroSummary:
      "Plataforma de comercio mayorista con validación de montos mínimos de compra, gestión ágil de pedidos, sorteos fidelizadores y 0% de comisiones por venta.",
    category: "E-commerce Mayorista",
    location: "Rosario / Envíos a todo el país",
    year: "2025",
    challenge: [
      "La tienda utilizaba plataformas comerciales de terceros que cobraban comisiones agresivas sobre cada transacción y limitaban la personalización del flujo mayorista (mínimos de compra, listas de precios segmentadas y sorteos por volumen).",
      "Durante lanzamientos de temporada, la lentitud del checkout generaba abandonos de carritos de compras mayoristas de alto valor.",
    ],
    solution: [
      "Desarrollamos una tienda web a medida en Next.js, diseñada específicamente para revendedoras y comerciantes que compran por volumen.",
      "Implementamos un checkout con validación de compra mínima ($50.000+), selector dinámico de colores y talles y seguimiento de envíos en tiempo real.",
      "Creamos el módulo 'Club Mayorista', que asigna chances automáticas para sorteos de mercadería según el monto acumulado de compras, aumentando la retención mensual.",
      "Integramos pasarela de pagos directa sin intermediarios, eliminando costos fijos porcentuales sobre la facturación.",
    ],
    deliverables: [
      "E-commerce mayorista de alto rendimiento con tiempo de carga inferior a 1 segundo.",
      "Filtros avanzados por categoría, rango de talles, marcas y promociones.",
      "Módulo de fidelización Club Mayorista con sorteos automáticos.",
      "Integración de pagos con Mercado Pago y confirmaciones vía WhatsApp.",
    ],
    impact: [
      "Ahorro permanente de comisiones mensuales por venta respecto a plataformas enlatadas.",
      "Aumento significativo en la tasa de finalización de compra gracias a la velocidad nativa.",
      "Consolidación de una comunidad activa de revendedoras en múltiples provincias.",
    ],
    metrics: [
      { value: "0%", label: "Comisiones por venta", detail: "Sin cargos ocultos sobre cobros" },
      { value: "0.8s", label: "Carga de catálogo", detail: "Velocidad nativa en Next.js" },
      { value: "$50k+", label: "Ticket mínimo", detail: "Filtrado automático B2B" },
    ],
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Mercado Pago Checkout",
      "Node.js",
      "Supabase",
    ],
    liveUrl: "https://dulcevalentin.com.ar/",
    look: { bar: "#e8a5b8", block: "#f0d5dc" },
  },
  {
    slug: "rey-de-reyes-importadora-mayorista",
    name: "Rey de Reyes",
    client: "Rey de Reyes Importadora",
    title: "Tienda de importación directa con 4 niveles de cliente y descuentos automáticos por volumen",
    heroSummary:
      "Arquitectura de comercio mayorista con segmentación automática de clientes (Bronce, Plata, Oro y Platinum), descuentos por escala y gestión logística para compradores frecuentes.",
    category: "E-commerce Mayorista",
    location: "Rosario, Santa Fe",
    year: "2025",
    challenge: [
      "Una importadora directa maneja diferentes tipos de compradores: desde pequeños comerciantes que inician hasta distribuidores que adquieren bultos enteros todas las semanas.",
      "Manejar cotizaciones personalizadas manualmente generaba confusiones de precios, disputas comerciales y una enorme carga operativa en el mostrador de ventas.",
    ],
    solution: [
      "Construimos una plataforma web donde los precios se adaptan dinámicamente según el nivel de cliente autenticado (Bronce, Plata, Oro y Platinum).",
      "Al subir de categoría según el volumen histórico de compras, el cliente visualiza sus descuentos aplicados directamente en el catálogo sin tener que solicitar cotización previa.",
      "Optimizamos el sistema de pedidos para permitir armado rápido de carritos por curvas de talles y pedidos exprés con envío directo al depósito comercial.",
    ],
    deliverables: [
      "Catálogo mayorista segmentado con actualización dinámica de precios en tiempo real.",
      "Sistema de niveles comerciales y gamificación B2B.",
      "Rastreador de estado de preparación y despacho de pedidos.",
      "Canal directo con vendedores asignados por cuenta comercial.",
    ],
    impact: [
      "Incremento del 35% en el ticket promedio por el incentivo de alcanzar el siguiente nivel de descuento.",
      "Reducción total de errores humanos al cotizar mercadería importada.",
    ],
    metrics: [
      { value: "4", label: "Niveles de clientes", detail: "Bronce, Plata, Oro, Platinum" },
      { value: "+35%", label: "Ticket promedio", detail: "Gamificación del volumen B2B" },
      { value: "100%", label: "Listas automatizadas", detail: "Precios precisos sin demoras" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WhatsApp Integration"],
    liveUrl: "https://reydreyes.ar/",
    look: { bar: "#c8502d", block: "#e9d3c6" },
  },
  {
    slug: "las-manitos-de-mili-turnos-seo-local",
    name: "Las Manitos de Mili",
    client: "Estudio Las Manitos de Mili",
    title: "Sistema de turnos online y estrategia de SEO Local con 68.6% de CTR en Rosario",
    heroSummary:
      "Combinación de software web de reservas en tiempo real con optimización extrema para Google Maps y búsquedas locales, logrando liderazgo orgánico en Rosario.",
    category: "SEO Local & Turnos",
    location: "Rosario, Santa Fe",
    year: "2025",
    challenge: [
      "La gestión de turnos mediante mensajes directos de Instagram o WhatsApp demandaba más de 3 horas diarias de atención, sufría cancelaciones sin aviso y no lograba captar nuevos clientes que buscaban servicios estéticos en Google.",
      "La competencia en el rubro en Rosario estaba saturada de perfiles de redes sociales pero con nula presencia web indexable.",
    ],
    solution: [
      "Desarrollamos una landing orientada a conversión con sistema de reservas interactivas: selección de servicio, profesional, fecha y hora en tiempo real con bloqueo automático de agenda.",
      "Implementamos confirmaciones y recordatorios automatizados por WhatsApp para erradicar las inasistencias.",
      "Estructuramos el sitio con Schema.org LocalBusiness, geoetiquetas exactas de Rosario y velocidad de carga móvil en menos de 600 milisegundos.",
    ],
    deliverables: [
      "Plataforma de turnos online autogestionables disponible 24/7.",
      "Optimización On-Page y Local SEO con microformatos estructurados.",
      "Sistema de recordatorios automáticos por mensajería.",
      "Panel para el profesional con vista de calendario y control de disponibilidad.",
    ],
    impact: [
      "Posición media de 2.1 en las búsquedas locales de Google para el término principal en Rosario.",
      "Tasa de clics (CTR) extraordinaria del 68.6% en Google Search Console.",
      "Agenda completa con dos a tres semanas de anticipación.",
    ],
    metrics: [
      { value: "2.1", label: "Posición media", detail: "Top de resultados en Google Rosario" },
      { value: "68.6%", label: "CTR orgánico", detail: "Efectividad récord en Search Console" },
      { value: "100%", label: "Turnos online", detail: "Cero tiempo perdido en responder chats" },
    ],
    stack: [
      "Next.js",
      "React",
      "Schema.org Microdata",
      "Google Maps Geocoding",
      "WhatsApp API",
    ],
    testimonial: {
      quote:
        "La web me cambió el día a día. Antes me pasaba la noche contestando mensajes de turnos; ahora las clientas reservan solas y cuando la gente busca en Google en Rosario, aparezco primera.",
      author: "Milagros",
      role: "Fundadora de Las Manitos de Mili",
    },
    liveUrl: "https://lasmanitosdemili.com.ar/",
    look: { bar: "#9a6fb0", block: "#e6dcee" },
  },
];

export const getCaseStudyBySlug = (slug: string) =>
  CASE_STUDIES.find((c) => c.slug === slug);

export const getCaseStudiesSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: CASE_STUDIES.map((c, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "CreativeWork",
      name: c.title,
      headline: c.title,
      description: c.heroSummary,
      url: absoluteUrl(`/casos-de-exito/${c.slug}`),
    },
  })),
});
