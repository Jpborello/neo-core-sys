import { SITE, absoluteUrl } from "./site";

export interface BlogPost {
  slug: string;
  title: string;
  /** Título para Google (≈60 caracteres). Si falta, se usa title. */
  seoTitle?: string;
  subtitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  /** Landing de servicio relacionada: se enlaza desde el lateral del artículo. */
  service?: { href: string; label: string };
  readTime: string;
  category: "Costos & Presupuesto" | "Arquitectura & Software" | "Transformación Digital" | "Inteligencia Artificial";
  keywords: string[];
  author: {
    name: string;
    role: string;
    url: string;
  };
  tableOfContents: Array<{
    id: string;
    title: string;
  }>;
  sections: Array<{
    id: string;
    title: string;
    content: string[];
    callout?: {
      title: string;
      text: string;
    };
    table?: {
      headers: string[];
      rows: string[][];
    };
    list?: string[];
    /** Muestra la calculadora de costos interactiva al final de la sección. */
    calculator?: boolean;
  }>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "cuanto-cuesta-desarrollar-un-software-a-medida-en-argentina",
    title: "Cuánto cuesta desarrollar un software a medida en Argentina (Guía 2026)",
    seoTitle: "¿Cuánto cuesta un software a medida? Precios Argentina 2026",
    subtitle:
      "Desglose transparente de costos, factores determinantes, tarifas por hora y cómo evaluar el retorno de inversión antes de contratar una software factory.",
    description:
      "Precios 2026 en Argentina: un MVP va de USD 2.000 a 4.500 y un sistema de gestión de USD 4.500 a 10.000. Qué define el costo, plazos y cómo evitar sobrecostos.",
    publishedAt: "2026-11-04",
    updatedAt: "2026-12-16",
    service: { href: "/calculadora-costo-software", label: "Calculadora de costos" },
    readTime: "9 min de lectura",
    category: "Costos & Presupuesto",
    keywords: [
      "cuanto cuesta desarrollar un software a medida en argentina",
      "costo desarrollo software argentina 2026",
      "cuanto cuesta un software",
      "cuanto vale un software",
      "precio software a medida rosario",
      "presupuesto software factory argentina",
      "desarrollo de sistemas a medida precios",
    ],
    author: {
      name: SITE.founder.name,
      role: SITE.founder.jobTitle,
      url: SITE.founder.github,
    },
    tableOfContents: [
      { id: "factores-costo", title: "1. ¿Qué factores determinan el costo de un software?" },
      { id: "rangos-precios", title: "2. Rangos de inversión de referencia en Argentina" },
      { id: "costos-ocultos", title: "3. El verdadero costo del software 'enlatado' (SaaS)" },
      { id: "como-cotizar", title: "4. Metodología de cotización: cómo evitar sorpresas" },
      { id: "calculo-roi", title: "5. Cómo calcular el retorno de inversión (ROI)" },
    ],
    sections: [
      {
        id: "factores-costo",
        title: "1. ¿Qué factores determinan el costo de un software?",
        content: [
          "Una de las primeras preguntas que nos hace cualquier directivo o dueño de empresa es: '¿Cuánto me va a salir un sistema para mi negocio?'. La respuesta honesta siempre depende del alcance, pero existen variables universales que definen la inversión de cualquier proyecto tecnológico.",
          "El desarrollo de software no es un producto estandarizado que se compra en una góndola, sino un trabajo de ingeniería aplicado a las particularidades de tu operación comercial. No cuesta lo mismo un portal de autogestión de turnos que un sistema ERP distribuido con facturación electrónica AFIP y sincronización de depósitos en tiempo real.",
        ],
        list: [
          "Complejidad de las reglas de negocio: La cantidad de condiciones, permisos de usuarios y validaciones que debe procesar el sistema.",
          "Integraciones de terceros: Conexiones con pasarelas de pago (Mercado Pago, Plus Pagos), webservices fiscales (AFIP/ARCA), logística o mensajería (WhatsApp Cloud API).",
          "Arquitectura de datos y volumen de usuarios: Un sistema diseñado para 10 operadores internos requiere una infraestructura distinta a una plataforma con miles de clientes concurrentes.",
          "Nivel de diseño y experiencia de usuario (UI/UX): Interfaces hechas a medida con componentes propios versus librerías genéricas prediseñadas.",
          "Seguridad y cumplimiento: Cifrado de datos en reposo, auditoría de logs, autenticación multifactor (MFA) y roles granulares.",
        ],
        callout: {
          title: "Principio de ingeniería clave",
          text: "El 70% de las demoras y sobrecostos en desarrollo de software ocurren por una definición deficiente de requerimientos al inicio. Un buen relevamiento previo ahorra miles de dólares en retrabajos posteriores.",
        },
      },
      {
        id: "rangos-precios",
        calculator: true,
        title: "2. Rangos de inversión de referencia en el mercado argentino",
        content: [
          "Para brindar claridad presupuestaria, en la industria del software se suelen categorizar los proyectos en tres niveles de envergadura. Estos valores corresponden a desarrollos profesionales con código nativo, arquitectura escalable y soporte técnico garantizado:",
        ],
        table: {
          headers: ["Tipo de Proyecto", "Alcance habitual", "Plazo estimado", "Rango de inversión (ARS / USD)"],
          rows: [
            [
              "MVP / Aplicación Especializada",
              "Plataforma de turnos, catálogo B2B inicial o portal de autogestión específico.",
              "4 a 8 semanas",
              "USD 2.000 – USD 4.500",
            ],
            [
              "Sistema de Gestión / Portal Empresarial",
              "ERP liviano a medida, gestión gremial/asociativa, e-commerce mayorista con stock multidepósito.",
              "8 a 16 semanas",
              "USD 4.500 – USD 10.000",
            ],
            [
              "Plataforma Cloud Compleja + IA",
              "Sistemas distribuidos, automatización con agentes autónomos de IA, facturación AFIP masiva.",
              "16 a 28 semanas",
              "USD 10.000 – USD 25.000+",
            ],
          ],
        },
      },
      {
        id: "costos-ocultos",
        title: "3. El verdadero costo del software 'enlatado' (SaaS)",
        content: [
          "Muchas empresas optan inicialmente por alquilar una plataforma SaaS existente pensando que es más barata. Sin embargo, a mediano plazo suelen toparse con tres problemas estructurales:",
          "Primero, las comisiones sobre ventas. Plataformas de e-commerce enlatadas cobran entre el 1% y el 3% de la facturación bruta, además de los costos de la pasarela de pagos. Para un comercio que factura $50.000.000 mensuales, eso representa cientos de miles de pesos tirados a la basura todos los meses.",
          "Segundo, el costo por licencia de usuario. A medida que tu equipo crece, pagar USD 30 o USD 80 por usuario al mes en herramientas extranjeras se convierte en un costo fijo dolarizado que ahoga los márgenes de una pyme argentina.",
          "Y tercero, el 'techo tecnológico': cuando tu negocio necesita una funcionalidad específica (como listas de precios por volumen o integración con tu depósito local) y la plataforma no lo permite, tu empresa queda rehén de limitaciones ajenas.",
        ],
      },
      {
        id: "como-cotizar",
        title: "4. Metodología de cotización: cómo evitar sorpresas",
        content: [
          "En Neo Core Sys trabajamos bajo una metodología transparente dividida en etapas claras:",
          "1. Fase de Discovery & Relevamiento: Analizamos el flujo operativo real de tu negocio, no solo lo que decís que querés, sino cómo trabajan tus empleados y qué fricciones tienen a diario.",
          "2. Especificación Técnica y Prototipado: Presentamos el diagrama de arquitectura, el modelo de datos y el flujo de pantallas antes de tirar la primera línea de código.",
          "3. Desarrollo iterativo por sprints: Entregas funcionales cada 2 semanas para que puedas validar y usar los módulos en producción de forma progresiva. Cada etapa se paga recién cuando la ves funcionando: no pedimos anticipo, solo se adelanta el dominio y el servidor.",
          "4. Puesta en marcha, capacitación y garantía: Despliegue con monitoreo 24/7 y garantía de soporte ante cualquier eventualidad técnica.",
        ],
      },
      {
        id: "calculo-roi",
        title: "5. Cómo calcular el retorno de inversión (ROI)",
        content: [
          "Un software a medida no debe verse como un gasto de sistemas, sino como un activo comercial con retorno medible. Para calcularlo, evaluá:",
          "• Horas de personal ahorradas: ¿Cuántas horas por semana pierde tu equipo administrativo cargando datos a mano o respondiendo consultas repetitivas? Si ahorrás 80 horas mensuales a tu equipo, el sistema se paga solo en menos de 6 meses.",
          "• Ventas no perdidas: ¿Cuántas ventas se caen por demoras en responder o por un checkout lento? Atender en menos de un segundo y cobrar sin trabas incrementa la facturación de forma directa.",
          "• Cero comisiones de plataforma: Todo lo que dejas de pagarle a plataformas intermediarias va directo a la rentabilidad neta de tu empresa.",
        ],
        callout: {
          title: "Cotización a medida",
          text: "¿Tenés un proyecto en mente en Rosario o Argentina? Escribinos y analizamos la viabilidad técnica y presupuestaria sin compromiso.",
        },
      },
    ],
  },
  {
    slug: "software-a-medida-vs-saas-comercial-cual-elegir",
    title: "Software a Medida vs. SaaS Enlatado: ¿Cuándo conviene programar tu propia plataforma?",
    seoTitle: "Software a Medida vs. Enlatado (SaaS): ¿Cuál conviene?",
    subtitle:
      "Comparativa exhaustiva entre comprar software estándar o programar una solución exclusiva para tus procesos de negocio.",
    description:
      "Software a medida o enlatado (SaaS): comparamos costos a 3 años, propiedad de los datos y flexibilidad, y te contamos cuándo conviene cada uno.",
    publishedAt: "2026-11-04",
    updatedAt: "2026-11-04",
    readTime: "8 min de lectura",
    category: "Arquitectura & Software",
    keywords: [
      "software a medida vs saas",
      "software a medida vs enlatado",
      "software enlatado",
      "saas vs software a la medida",
      "desarrollo propio vs software comercial",
      "ventajas software a medida pymes",
      "cuando desarrollar software propio",
      "soberania de datos software propio",
    ],
    author: {
      name: SITE.founder.name,
      role: SITE.founder.jobTitle,
      url: SITE.founder.github,
    },
    tableOfContents: [
      { id: "dilema", title: "1. El dilema de toda empresa en crecimiento" },
      { id: "comparativa", title: "2. Cuadro comparativo: A Medida vs. SaaS" },
      { id: "cuando-saas", title: "3. ¿Cuándo sí conviene contratar un SaaS?" },
      { id: "cuando-medida", title: "4. ¿Cuándo es momento de construir a medida?" },
      { id: "propiedad-intelectual", title: "5. Propiedad intelectual y valor de la empresa" },
    ],
    sections: [
      {
        id: "dilema",
        title: "1. El dilema de toda empresa en crecimiento",
        content: [
          "Toda empresa que empieza a superar los 10 o 20 empleados llega al mismo punto de inflexión: las herramientas estándar (hojas de cálculo, Trello, Shopify, Tiendanube o CRM prefabricados) comienzan a crujir.",
          "Aparecen duplicaciones de datos, procesos que requieren malabares entre cinco pestañas abiertas y la incómoda sensación de que la empresa se está adaptando a las limitaciones de los programas, en vez de que los programas se adapten a la empresa.",
        ],
      },
      {
        id: "comparativa",
        title: "2. Cuadro comparativo: A Medida vs. SaaS Enlatado",
        content: [
          "Analicemos los aspectos clave que diferencian a ambas alternativas estratégicas:",
        ],
        table: {
          headers: ["Criterio", "Software a Medida", "SaaS Comercial (Enlatado)"],
          rows: [
            ["Costos iniciales", "Mayor inversión al inicio (CapEx)", "Bajo costo inicial de suscripción"],
            ["Costos a 3 años", "Mantenimiento mínimo de servidores (muy económico)", "Altísimo: licencias crecientes + comisiones por venta"],
            ["Adaptabilidad", "100% ajustado a tus procesos y flujos únicos", "Rígido: tenés que moldear tu negocio a sus reglas"],
            ["Propiedad de datos", "Total soberanía sobre base de datos y código fuente", "Datos alojados en infraestructura ajena bajo términos ajenos"],
            ["Velocidad de carga", "Optimizada para tu caso específico (Core Web Vitals verdes)", "Cargada de scripts genéricos que ralentizan la app"],
            ["Integraciones", "Conexión directa con tus sistemas, APIs y WhatsApp", "Limitadas a plugins oficiales aprobados por la plataforma"],
          ],
        },
      },
      {
        id: "cuando-saas",
        title: "3. ¿Cuándo sí conviene contratar un SaaS comercial?",
        content: [
          "Ser honestos con el cliente es nuestro primer valor. No siempre recomendamos desarrollar a medida desde el día uno. Un SaaS es ideal en las siguientes situaciones:",
          "• Validación de una idea inicial: Si recién estás probando si un producto tiene demanda, no inviertas en software a medida; usá una herramienta gratuita o barata para validar el mercado.",
          "• Procesos universales no diferenciadores: Para la contabilidad impositiva básica, herramientas como Tango o Xero ya resuelven los requerimientos legales sin necesidad de reinventar la rueda.",
          "• Falta de presupuesto inicial consolidado: Si la empresa no cuenta con capital para financiar la etapa de diseño y desarrollo.",
        ],
      },
      {
        id: "cuando-medida",
        title: "4. ¿Cuándo es momento de construir a medida?",
        content: [
          "El desarrollo a medida es el salto natural cuando:",
          "1. Tus procesos comerciales son tu ventaja competitiva: Si tenés una forma única de presupuestar, despachar mercadería o categorizar clientes mayoristas, ningún software enlatado te lo va a resolver bien.",
          "2. Estás perdiendo dinero en comisiones por venta: Cuando tu facturación web escala, las comisiones de plataformas intermediarias superan con creces el costo de programar tu propio e-commerce.",
          "3. Necesitás conectar múltiples piezas: Si tus empleados tienen que copiar datos a mano de un sistema a otro, estás pagando sueldos para hacer tareas mecánicas que un software a medida resuelve en microsegundos.",
        ],
      },
      {
        id: "propiedad-intelectual",
        title: "5. Propiedad intelectual y valor de tu empresa",
        content: [
          "Un beneficio poco mencionado pero decisivo: el software a medida es un activo que incrementa la valuación patrimonial de tu empresa. Si el día de mañana querés vender la compañía o asociarte con inversores, poseer una plataforma tecnológica propia y exclusiva añade un valor patrimonial incalculable.",
          "En contrapartida, una empresa que corre 100% sobre plantillas genéricas no tiene ninguna barrera de entrada tecnológica frente a sus competidores.",
        ],
      },
    ],
  },
  {
    slug: "como-modernizar-sistemas-obsoletos-migracion-cloud",
    title: "De planillas de Excel y sistemas heredados a la nube: Guía de modernización para pymes",
    subtitle:
      "Estrategia paso a paso para reemplazar planillas desincronizadas y software de escritorio antiguo por plataformas web rápidas y seguras.",
    description:
      "Aprendé a modernizar sistemas obsoletos en tu empresa: cómo migrar de planillas de cálculo a aplicaciones web modernas en la nube sin frenar la operatoria diaria.",
    publishedAt: "2026-11-04",
    updatedAt: "2026-11-04",
    readTime: "7 min de lectura",
    category: "Transformación Digital",
    keywords: [
      "modernizar sistemas obsoletos empresa",
      "reemplazar planillas excel sistemas cloud",
      "migracion a la nube pymes argentina",
      "software legado como actualizar",
      "digitalizacion procesos comerciales rosario",
    ],
    author: {
      name: SITE.founder.name,
      role: SITE.founder.jobTitle,
      url: SITE.founder.github,
    },
    tableOfContents: [
      { id: "el-sindrome-excel", title: "1. El síndrome de la planilla infinita" },
      { id: "riesgos", title: "2. Los riesgos ocultos de los sistemas obsoletos" },
      { id: "estrategia-fases", title: "3. Estrategia de migración por fases sin frenar la empresa" },
      { id: "stack-recomendado", title: "4. Stack tecnológico recomendado para 2026" },
      { id: "beneficios-inmediatos", title: "5. Beneficios inmediatos tras la modernización" },
    ],
    sections: [
      {
        id: "el-sindrome-excel",
        title: "1. El síndrome de la planilla infinita",
        content: [
          "En casi todas las pymes de Argentina se repite la misma historia: la empresa comenzó con una planilla de Excel que funcionaba de maravillas. Con los años, esa planilla creció a 40 columnas, cientos de filas, fórmulas cruzadas que solo una persona entiende y versiones nombradas 'inventario_final_v3_CORREGIDO_definitivo.xlsx'.",
          "Cuando dos personas abren el archivo al mismo tiempo, los datos se sobreescriben. Cuando alguien borra una celda sin querer, se cae el control de inventario. Lo que empezó como una solución práctica se convierte en una traba operativa.",
        ],
      },
      {
        id: "riesgos",
        title: "2. Los riesgos ocultos de los sistemas obsoletos",
        content: [
          "Mantener sistemas viejos de escritorio (hechos en Visual FoxPro, Access o aplicaciones instaladas localmente en Windows XP/7) acarrea graves riesgos:",
        ],
        list: [
          "Vulnerabilidad ante pérdida de datos: Si el disco duro de la máquina principal falla o entra un ransomware, la empresa pierde años de historial comercial.",
          "Inmovilidad física: El dueño o los directores no pueden saber qué se vendió o qué stock hay si no están físicamente sentados en la oficina.",
          "Incompatibilidad con canales digitales: No pueden conectarse con WhatsApp, con pasarelas de pago modernas ni con e-commerce.",
          "Renuncia de personal clave: Cuando el único empleado que sabe 'cómo funciona el sistema viejo' se va de la empresa, nadie más puede operarlo.",
        ],
      },
      {
        id: "estrategia-fases",
        title: "3. Estrategia de migración por fases sin frenar la empresa",
        content: [
          "El mayor temor de los directores es: '¿Y si migramos y dejamos de operar por dos semanas?'. La clave de una modernización exitosa es no hacer un 'big bang', sino avanzar por capas modulares:",
          "Fase 1: Mapeo y saneamiento de datos. Se extraen los datos históricos de las planillas o bases antiguas, se limpian duplicados y se estructuran en una base de datos relacional moderna (PostgreSQL).",
          "Fase 2: Convivencia y shadow running. Se despliega el nuevo sistema web en paralelo. Los usuarios lo prueban con datos reales mientras el sistema anterior sigue activo como respaldo de seguridad.",
          "Fase 3: Apagado programado del sistema viejo. Una vez que el equipo se siente cómodo y seguro con la nueva interfaz, se realiza el corte definitivo sin un solo minuto de inactividad comercial.",
        ],
      },
      {
        id: "stack-recomendado",
        title: "4. Stack tecnológico recomendado para 2026",
        content: [
          "Para garantizar que el nuevo sistema dure los próximos 10 años sin volverse obsoleto, en Neo Core Sys empleamos tecnologías estándar de la industria:",
          "• Frontend: Next.js y React con diseño responsive optimizado tanto para computadoras de escritorio como para celulares.",
          "• Base de datos: PostgreSQL, el estándar mundial en confiabilidad, integridad transaccional y velocidad de consulta.",
          "• Infraestructura Cloud: Servidores con escalado automático, backups diarios cifrados y disponibilidad garantizada del 99.9%.",
          "• Seguridad: Autenticación por tokens JWT/OAuth, permisos por perfil (administrador, operador, vendedor) y registro de auditoría de cada acción.",
        ],
      },
      {
        id: "beneficios-inmediatos",
        title: "5. Beneficios inmediatos tras la modernización",
        content: [
          "El impacto se percibe desde la primera semana de uso: control total desde el celular en cualquier momento del día, cero pérdida de información, reportes automáticos en tiempo real y empleados enfocados en vender en lugar de copiar datos manualmente.",
        ],
      },
    ],
  },
  {
    slug: "agentes-de-inteligencia-artificial-para-empresas-whatsapp-crm",
    service: { href: "/automatizacion-whatsapp", label: "Automatización de WhatsApp con IA" },
    title: "Agentes de Inteligencia Artificial para empresas: Ventas y atención 24/7 conectadas a tu base de datos",
    subtitle:
      "Cómo un agente autónomo con LLM puede responder sobre stock, cotizar en lenguaje natural y cerrar ventas completas sin intervención humana.",
    description:
      "Conocé cómo implementar agentes de inteligencia artificial en tu empresa: integración con WhatsApp Business, consulta de base de datos en tiempo real y cierre de ventas autónomo.",
    publishedAt: "2026-11-04",
    updatedAt: "2026-11-04",
    readTime: "9 min de lectura",
    category: "Inteligencia Artificial",
    keywords: [
      "agentes inteligencia artificial empresas argentina",
      "chatbot whatsapp ia base de datos",
      "bot de ventas autonomo rosario",
      "speed to lead automatizacion whatsapp",
      "crm con inteligencia artificial",
    ],
    author: {
      name: SITE.founder.name,
      role: SITE.founder.jobTitle,
      url: SITE.founder.github,
    },
    tableOfContents: [
      { id: "evolucion-chatbots", title: "1. El fin del menú rígido de opciones" },
      { id: "como-funciona", title: "2. Cómo funciona un agente conectado a tu base de datos" },
      { id: "speed-to-lead", title: "3. Speed-to-Lead: El factor decisivo para cerrar ventas" },
      { id: "caso-real", title: "4. Caso de aplicación real: El Paquetero" },
      { id: "como-implementar", title: "5. Requisitos técnicos para implementarlo en tu empresa" },
    ],
    sections: [
      {
        id: "evolucion-chatbots",
        title: "1. El fin del menú rígido de opciones ('Marcá 1 para ventas')",
        content: [
          "Todos conocemos la frustración de hablar con un bot tradicional de WhatsApp: 'Hola! Marcá 1 para consultas, 2 para envíos, 3 para hablar con un asesor'. Si el cliente escribe algo mínimamente fuera del libreto, el bot se rompe y responde 'No entendí tu consulta'.",
          "Esa tecnología ya quedó obsoleta. Con la llegada de los Modelos de Lenguaje Avanzados (LLMs) y la arquitectura de agentes autónomos, las empresas pueden ofrecer una experiencia conversacional idéntica a la de un vendedor senior experto, pero activa las 24 horas del día, los 365 días del año.",
        ],
      },
      {
        id: "como-funciona",
        title: "2. Cómo funciona un agente conectado a tu base de datos (Function Calling / Tool Use)",
        content: [
          "La gran diferencia entre un bot genérico (como ChatGPT por su cuenta) y un Agente de Negocios implementado por Neo Core Sys radica en el acceso seguro a tus sistemas internos mediante Tool Use y Retrieval-Augmented Generation (RAG).",
          "Cuando un cliente pregunta por WhatsApp: '¿Tenés stock del buzo oversize en color negro talle 4 y cuánto me sale llevando 10 unidades?', el agente realiza el siguiente flujo en milisegundos:",
        ],
        list: [
          "1. Interpretación semántica: Reconoce la intención de compra, el producto, la variante (color/talle) y la cantidad mayorista.",
          "2. Consulta en tiempo real: Se conecta mediante API a tu base de datos PostgreSQL y verifica la disponibilidad exacta en tu depósito físico.",
          "3. Aplicación de reglas de negocio: Aplica la escala de precios mayorista correspondiente a 10 unidades.",
          "4. Respuesta personalizada: Redacta una respuesta cálida y precisa, informando el precio total, el stock restante y ofreciendo el enlace de pago o la reserva inmediata.",
        ],
      },
      {
        id: "speed-to-lead",
        title: "3. Speed-to-Lead: El factor decisivo para cerrar ventas",
        content: [
          "Estudios de la consultora Harvard Business Review demuestran que las empresas que contactan a un prospecto dentro de los primeros 5 minutos tienen 21 veces más probabilidades de cerrar la venta en comparación con aquellas que tardan 30 minutos o más.",
          "En el comercio actual, el cliente no espera: busca en Google o Instagram, le escribe a tres proveedores a la vez y le compra al primero que le brinda una respuesta certera con precio y disponibilidad. Si tu equipo responde en 4 horas, el cliente ya le pagó a tu competidor.",
          "Un agente de IA reduce el Speed-to-Lead a menos de 1 segundo, operando con la misma velocidad a las 11 de la mañana que a las 3 de la madrugada.",
        ],
      },
      {
        id: "caso-real",
        title: "4. Caso de aplicación real: El Paquetero",
        content: [
          "En El Paquetero implementamos esta tecnología para atender la demanda constante de revendedores textiles. El resultado superó todas las expectativas: el bot comenzó a concretar ventas mayoristas 100% autónomas, coordinando el pedido, reservando las prendas en el inventario y entregando el link de confirmación.",
          "El equipo humano de ventas dejó de perder tiempo contestando 'sí, tenemos stock' 500 veces por día y pasó a enfocarse en clientes estratégicos y grandes cuentas corporativas.",
        ],
      },
      {
        id: "como-implementar",
        title: "5. Requisitos técnicos para implementarlo en tu empresa",
        content: [
          "Para desplegar un agente autónomo de IA efectivo en tu negocio, solo necesitás:",
          "• Un canal de WhatsApp Business oficial verificado con la API de Cloud.",
          "• Una base de datos o sistema accesible vía API con información actualizada de productos, precios y stock.",
          "• Un modelo de instrucciones y lineamientos comerciales (Prompt Engineering y guardrails éticos) para que el bot responda siempre bajo el tono de tu marca.",
        ],
        callout: {
          title: "¿Querés incorporar un agente en tu negocio?",
          text: "En Neo Core Sys desarrollamos e integramos agentes de inteligencia artificial a medida conectados a tu operativa existente. Hablemos para diseñar tu piloto.",
        },
      },
    ],
  },
];

export const getBlogPostBySlug = (slug: string) =>
  BLOG_POSTS.find((p) => p.slug === slug);

export const getBlogListSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Blog de Tecnología y Software a Medida | Neo Core Sys",
  description:
    "Artículos técnicos y guías estratégicas sobre desarrollo de software a medida, e-commerce mayorista B2B, migración cloud e inteligencia artificial para empresas.",
  url: absoluteUrl("/blog"),
  publisher: {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
  },
  blogPost: BLOG_POSTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: absoluteUrl(`/blog/${post.slug}`),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
  })),
});

