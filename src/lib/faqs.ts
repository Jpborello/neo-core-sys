/**
 * Preguntas frecuentes en texto plano. Se usa **negrita** para resaltar.
 * La misma fuente alimenta el HTML visible y el JSON-LD (FAQPage), así el
 * texto que leen Google y los buscadores de IA coincide con lo que ve la gente.
 */
export interface FaqItem {
  q: string;
  a: string;
}

/** Forma de pago. Se repite en la home y en la calculadora: tiene que ser siempre la misma. */
export const PAGO_FAQ: FaqItem = {
  q: "¿Tengo que pagar todo por adelantado?",
  a: "No. **No hay anticipo**: dividimos el proyecto en etapas cortas y cada una se paga **recién cuando la ves funcionando**. Lo único que se abona antes es el **dominio y el servidor**, porque son costos de terceros a tu nombre.",
};

export const HOME_FAQS: FaqItem[] = [
  {
    q: "¿Qué diferencia a Neo Core Sys de usar WordPress, Shopify o Tiendanube?",
    a: "Las plataformas enlatadas cobran comisiones por venta, son lentas en celulares y no permiten lógica de negocio avanzada. En Neo Core Sys desarrollamos sobre **código nativo (Next.js, TypeScript y PostgreSQL)**: velocidad instantánea, **100% de propiedad del sistema**, cero comisiones por transacción y la posibilidad de integrar agentes de IA conectados a tu propia base de datos.",
  },
  {
    q: "¿Cómo funciona un agente de IA que atiende y cierra ventas de forma autónoma?",
    a: "A diferencia de los chatbots de respuestas prearmadas, nuestros agentes **se conectan en tiempo real a tu base de datos de stock y precios**. Entienden lenguaje natural, consultan existencias al instante, asesoran al cliente y pueden generar el pedido final sin intervención humana, como opera en producción en **El Paquetero**.",
  },
  {
    q: "¿Por qué mis clientes van a encontrar mi web en Google y en respuestas de ChatGPT (SEO + GEO)?",
    a: "Combinamos SEO técnico con **GEO (Generative Engine Optimization)**: datos estructurados JSON-LD, archivos llms.txt, HTML semántico y contenido que responde preguntas de forma directa. Así Google, ChatGPT y Perplexity pueden entender y citar tu negocio. Nuestros clientes lograron **68.6% de CTR en Google Search Console** y su primera cita en ChatGPT en 30 días.",
  },
  {
    q: "¿Necesito conocimientos técnicos para administrar mi sistema o cargar productos?",
    a: "No. Cada sistema incluye un panel de administración a medida, simple y veloz, para **actualizar precios, cargar inventario, ver métricas y gestionar clientes** desde cualquier computadora o celular. Además capacitamos sin costo a vos y a tu equipo.",
  },
  {
    q: "¿Cuáles son los tiempos de entrega y cómo trabajamos durante el proyecto?",
    a: "Trabajamos con metodologías ágiles y transparentes. Los sitios institucionales o catálogos digitales suelen entregarse en **2 a 3 semanas**; las plataformas a medida (e-commerce + mini ERP, turnos, portales institucionales) llevan entre **4 y 8 semanas**. Cada semana tenés una demo funcional para probar avances antes del lanzamiento.",
  },
  PAGO_FAQ,
  {
    q: "¿Dónde está Neo Core Sys y a qué empresas atiende?",
    a: "Somos una software house con base en **Rosario, Santa Fe, Argentina**. Trabajamos con empresas, distribuidoras y comercios de toda la Argentina y Latinoamérica, con gestión y soporte 100% cloud y reuniones presenciales en Rosario cuando hacen falta.",
  },
  {
    q: "¿Qué proyectos desarrolló Neo Core Sys?",
    a: "Entre los casos en producción están **Dulce Valentín** y **Rey de Reyes** (e-commerce mayorista de indumentaria), **El Paquetero** (e-commerce + ERP + agente de IA), **Las Manitos de Mili** (turnos online y SEO local), **ATFAR** (portal del sindicato de trabajadores de farmacia de Rosario) y **Cuánto Te Quiero** (e-commerce infantil de alto tráfico).",
  },
];

export const ECOMMERCE_FAQS: FaqItem[] = [
  {
    q: "¿Cómo se manejan las listas de precios diferenciadas por cliente o volumen?",
    a: "El sistema permite configurar **múltiples listas de precios automáticas** (revendedores, distribuidores grandes, compras por bulto cerrado o por curva de talles). Cuando el cliente mayorista inicia sesión con su CUIT o usuario, ve únicamente los precios y descuentos que le corresponden, evitando errores de cotización.",
  },
  {
    q: "¿El bot de IA realmente consulta el stock antes de confirmar un pedido?",
    a: "Sí. Nuestro agente de IA está **conectado en tiempo real a tu base de datos PostgreSQL**. Puede responder consultas como “¿Tenés 50 remeras talle L en color negro?”, verificar el stock físico al instante, reservar los productos y generar el pedido listo para despachar, tal como funciona en **El Paquetero**.",
  },
  {
    q: "¿Por qué un desarrollo propio a medida y no Tiendanube o Shopify?",
    a: "Las plataformas enlatadas cobran comisiones por cada venta, son lentas para catálogos masivos y no permiten lógicas B2B reales (compras por curva, mínimos por bulto cerrado o límites de crédito por cuenta corriente). Con un sistema propio en **Next.js** tenés **cero comisiones por venta**, carga instantánea y la propiedad total de tu software.",
  },
  {
    q: "¿Cómo se conecta el sistema con la logística y facturación de la empresa?",
    a: "Desarrollamos un **mini ERP integrado** que emite remitos y hojas de ruta para el depósito, y que se puede sincronizar con sistemas contables existentes o servicios de logística (transporte de cargas, expresos y despachos a todo el país).",
  },
];

export const ROSARIO_FAQS: FaqItem[] = [
  {
    q: "¿Por qué elegir una software house local en Rosario en vez de una agencia de Buenos Aires o del exterior?",
    a: "La cercanía marca la diferencia: **conocemos el mercado productivo, comercial y logístico de Rosario y la región de Santa Fe**. Podemos reunirnos presencialmente o coordinar llamadas inmediatas sin intermediarios. Además trabajás directamente con los ingenieros que programan tu sistema, con agilidad de respuesta y soporte real.",
  },
  {
    q: "¿Se pueden migrar los datos de nuestros sistemas de escritorio antiguos o planillas de Excel?",
    a: "Sí. En casi todos nuestros proyectos (como **ATFAR** o **El Paquetero**) migramos bases históricas desde Excel, Access o sistemas legados hacia bases relacionales modernas (PostgreSQL), limpiando datos duplicados y cuidando que no se pierda ningún historial contable o de clientes.",
  },
  {
    q: "¿Cómo funciona el CRM con bot de IA para responder consultas comerciales en Rosario?",
    a: "Desarrollamos un **CRM a medida con agentes de IA autónomos** que atienden consultas en menos de 1 segundo, precalifican al interesado y, en horario comercial, lo derivan en caliente a tu vendedor. Fuera de hora capturan nombre, WhatsApp y horario preferido para llamarlo a primera hora.",
  },
  {
    q: "¿Cuáles son los tiempos promedio de desarrollo y entrega?",
    a: "Trabajamos con metodología ágil: ciclos de **2 a 4 semanas** para módulos iniciales y **4 a 8 semanas** para plataformas completas. Cada semana tenés una demo funcional online para probar el avance antes de salir a producción.",
  },
];

export const SANTA_FE_FAQS: FaqItem[] = [
  {
    q: "¿Qué hace una empresa de software en Santa Fe como Neo Core Sys?",
    a: "Diseñamos, programamos y mantenemos **software a medida para empresas de la provincia de Santa Fe**: sistemas de gestión en la nube, portales institucionales, e-commerce mayorista, CRM con agentes de IA y migración de sistemas viejos o planillas de Excel. Somos una software house con base en **Rosario** que trabaja con clientes de toda la provincia.",
  },
  {
    q: "¿Trabajan con empresas de Santa Fe capital, Rafaela, Reconquista o Venado Tuerto?",
    a: "Sí. Trabajamos de forma **100% remota con toda la provincia de Santa Fe** (reuniones online, demos semanales y soporte por WhatsApp) y nos reunimos de forma presencial en Rosario cuando hace falta. Un ejemplo es **ATFAR**, la Asociación de Trabajadores de Farmacia de Rosario, cuyo portal usan farmacias empleadoras de Rosario y la región.",
  },
  {
    q: "¿Cuánto cuesta desarrollar un software a medida en Santa Fe?",
    a: "Depende del alcance: cantidad de módulos, usuarios, integraciones (AFIP, WhatsApp, pasarelas de pago) y migración de datos. Después de una primera reunión sin cargo enviamos un **presupuesto cerrado por etapas**, para que sepas exactamente qué se entrega en cada una y cuánto cuesta antes de empezar.",
  },
  {
    q: "¿El software queda a nombre de mi empresa?",
    a: "Sí. Entregamos el **código fuente y la base de datos a nombre del cliente**. No hay comisiones por venta ni licencias por usuario: el sistema es un activo de tu empresa y lo podés seguir evolucionando con nosotros o con otro equipo.",
  },
];

export const APPS_FAQS: FaqItem[] = [
  {
    q: "¿Qué tipo de aplicaciones desarrollan en Rosario?",
    a: "Desarrollamos **aplicaciones web** (sistemas de gestión, portales de clientes, turnos online, paneles administrativos), **apps móviles para Android e iOS** y **sitios web profesionales** optimizados para Google. Cada proyecto se programa a medida con Next.js, React, Flutter y PostgreSQL.",
  },
  {
    q: "¿Me conviene una aplicación web o una app móvil?",
    a: "En la mayoría de los casos conviene empezar por una **aplicación web responsive**: funciona en cualquier celular y computadora, no depende de las tiendas y se publica más rápido. Una **app nativa** tiene sentido cuando necesitás notificaciones push, uso sin conexión, o uso intensivo de cámara o GPS. En la primera reunión te recomendamos la opción que realmente necesitás.",
  },
  {
    q: "¿Cuánto tarda el desarrollo de una aplicación?",
    a: "Un sitio web profesional o catálogo suele estar listo en **2 a 3 semanas**; una aplicación web a medida lleva entre **4 y 8 semanas**; una app móvil publicada en Google Play y App Store requiere más tiempo por las pruebas en dispositivos y la revisión de las tiendas. Cada semana tenés una demo funcional.",
  },
  {
    q: "¿También se encargan del diseño de la app y del posicionamiento en Google?",
    a: "Sí. Hacemos el **diseño UI/UX** de cada pantalla y dejamos la aplicación lista para buscadores: SEO técnico, datos estructurados y optimización para que Google y asistentes de IA como ChatGPT puedan encontrarla y recomendarla. **Las Manitos de Mili** alcanzó 68.6% de CTR en Google con este enfoque.",
  },
];

export const CRM_FAQS: FaqItem[] = [
  {
    q: "¿Qué es un CRM para concesionarias y en qué se diferencia de uno genérico?",
    a: "Es un sistema que ordena las consultas, los vendedores y el stock de una agencia de autos. A diferencia de un CRM genérico, **cada lead queda asociado a un vehículo** y avanza por las etapas reales de la venta: sin asignar, asignado, en seguimiento, visita o test drive, propuesta enviada y vendido.",
  },
  {
    q: "¿El bot puede responder consultas de autos por WhatsApp?",
    a: "Sí. El bot conversa con el interesado, registra qué auto busca y si quiere financiar, y **le avisa al vendedor con todos los datos del cliente**. Desde ese momento se pausa en ese chat para que siga una persona.",
  },
  {
    q: "¿Cuánto cuesta un CRM para una concesionaria?",
    a: "Depende de los módulos, la cantidad de vendedores y si hay que migrar datos o conectar tu web actual. Después de una primera reunión sin cargo te enviamos un **presupuesto por etapas**. El consumo de WhatsApp y del modelo de IA se paga aparte, según el uso.",
  },
  {
    q: "¿Sirve para una agencia de usados chica?",
    a: "Sí. Se puede **empezar con el tablero de leads y el bot**, y sumar después inventario, tasaciones, rentabilidad o postventa. No hace falta implementar todo junto.",
  },
];

export const WHATSAPP_OFICIAL_FAQS: FaqItem[] = [
  {
    q: "¿Tengo que dejar de usar la app de WhatsApp Business?",
    a: "No. Con la **coexistencia** de Meta seguís usando la app en tu celular con el mismo número, tus chats y tus contactos. El asistente contesta por la API oficial y vos podés intervenir desde el teléfono cuando quieras.",
  },
  {
    q: "¿Qué diferencia hay con los bots que conectan WhatsApp con un código QR?",
    a: "Los bots por QR usan WhatsApp Web de forma no oficial y **el número se puede bloquear** en cualquier momento. Nosotros conectamos tu número por la **API oficial de Meta**, como Proveedor Tecnológico aprobado, así que no hay riesgo de bloqueo por usar un bot.",
  },
  {
    q: "¿Qué pasa si contesto yo un chat desde el celular?",
    a: "El asistente lo detecta y **se corre de esa conversación** por unas horas para no pisarte. Los demás chats los sigue atendiendo.",
  },
  {
    q: "¿Cuánto cobra Meta por usar la API oficial?",
    a: "Responder los mensajes que te escriben los clientes **no tiene costo de Meta** dentro de las 24 horas de su último mensaje. Meta cobra los mensajes de plantilla que envía tu empresa por iniciativa propia, como recordatorios o promociones, y ese cargo lo paga cada negocio directamente a Meta.",
  },
  {
    q: "¿Cómo se conecta mi número?",
    a: "Te pasamos un **link de conexión**. Iniciás sesión con Facebook, elegís tu cuenta de negocio y tu número, y confirmás con un código desde la app. Tarda unos minutos y no hace falta cambiar de número.",
  },
];

export const WHATSAPP_FAQS: FaqItem[] = [
  {
    q: "¿Qué diferencia hay entre un bot con IA y uno de opciones?",
    a: "El de opciones obliga a elegir entre números (\"marcá 1 para ventas\"). El bot con IA **entiende lo que escribe el cliente** y responde con información de tu base de datos: productos, precios, talles y stock.",
  },
  {
    q: "¿El bot puede inventar precios o stock?",
    a: "Para evitarlo, el bot **trabaja con tu catálogo real** y arma el pedido a partir de los productos cargados en el sistema. Además, el cliente revisa el detalle y confirma en la web antes de que el pedido quede registrado.",
  },
  {
    q: "¿Puedo intervenir yo en una conversación?",
    a: "Sí. Todas las conversaciones se ven en un panel y podés **apagar el bot en un chat puntual** para seguir vos, o apagarlo por completo. Si un cliente manda un audio o una foto sin texto, queda para que lo atienda una persona.",
  },
  {
    q: "¿Cuánto cuesta automatizar WhatsApp con IA?",
    a: "Hay dos partes: el **desarrollo**, que depende de qué sistemas haya que conectar, y el **consumo mensual** de WhatsApp y del modelo de IA, que se paga según el uso. En la primera reunión sin cargo estimamos las dos.",
  },
];

export const COSTOS_FAQS: FaqItem[] = [
  PAGO_FAQ,
  {
    q: "¿El resultado de la calculadora es un presupuesto?",
    a: "No, es una **estimación orientativa** en dólares para que sepas en qué rango te movés. El presupuesto exacto sale de una reunión de relevamiento **sin cargo**, donde vemos cómo trabaja tu negocio y qué necesita de verdad.",
  },
  {
    q: "¿Por qué hay tanta diferencia entre el mínimo y el máximo?",
    a: "Porque dos proyectos del mismo tipo pueden ser muy distintos: la cantidad de pantallas, los tipos de usuario, los reportes y las integraciones cambian el trabajo. Por eso damos un **rango** y lo cerramos después del relevamiento.",
  },
  {
    q: "¿Qué pasa si quiero arrancar con algo más chico?",
    a: "Es lo que recomendamos. Se puede **empezar con lo esencial** y sumar módulos después. Como pagás por etapas, invertís a medida que ves resultados.",
  },
  {
    q: "¿De quién es el sistema cuando termina el proyecto?",
    a: "Tuyo. Con el pago final te entregamos el **código, el dominio y los accesos**. No pagás comisiones por venta ni licencias por usuario.",
  },
];

/** Quita el marcado **negrita** para usarlo como texto plano (JSON-LD, meta). */
export const stripMarkup = (text: string) => text.replace(/\*\*/g, "");

export const faqJsonLd = (items: FaqItem[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: stripMarkup(item.a) },
  })),
});
