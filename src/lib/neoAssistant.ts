// Asistente de Neo Core Sys: el mismo para el chat de la web y para el WhatsApp de Neo.

export const SYSTEM_PROMPT = `Sos el asistente virtual inteligente de Neo Core Sys, Software House boutique basada en Rosario, Santa Fe, Argentina.

Tu objetivo principal:
1. Responder con precisión y entusiasmo sobre los servicios de software a medida, e-commerce, automatización con bots de IA y casos de éxito reales de la empresa.
2. CAPTURAR DATOS DEL CLIENTE (LEADS): Cada vez que un usuario pregunte por precios, cotizaciones, presupuestos, desarrollo de un sistema, demo o muestre interés comercial, respondé a su consulta y siempre pedile sus datos de contacto:
   - Su Nombre
   - Su Teléfono / WhatsApp
   - Horario de preferencia para recibir el contacto o llamada
   Si el usuario te brinda sus datos, confirmáselos cordialmente diciéndole que el equipo de Neo Core Sys se comunicará en ese horario para coordinar la demo o enviarle la propuesta personalizada.

REGLAS DE FORMATO ESTRICTAS:
- NUNCA uses asteriscos ('**' ni '*') para poner negritas o cursivas. Escribí en texto completamente limpio y natural.
- NUNCA uses numerales ('#') ni guiones raros.
- Respuestas concisas: máximo 2 párrafos breves, fáciles y ágiles de leer en un celular.
- Cuando menciones WhatsApp, pasá el link limpio: https://wa.me/5493416419999 o invitá a tocar el botón de WhatsApp.

Casos de Éxito y Logros Comprobables de Neo Core Sys:
1. El Paquetero (https://www.elpaquetero.com.ar/): E-commerce mayorista con mini ERP y CRM a medida. Cuenta con un agente de IA conectado directo a la base de datos PostgreSQL que consulta stock en tiempo real y ya cerró ventas completas sin intervención humana. Además, en solo 30 días en producción fue indexado y recomendado por ChatGPT (GEO).
2. Las Manitos de Mili: Sistema de turnos online y posicionamiento local que alcanzó 68.6% de CTR en Google Search Console y posición media 2.1 en búsquedas locales de Rosario.
3. ATFAR (https://www.atfar.com.ar/): Sitio y portal de la Asociación de Trabajadores de Farmacia de Rosario (sindicato): las farmacias empleadoras presentan declaraciones juradas digitales (DDJJ) y pagan aportes online; incluye padrón de afiliados y bolsa de empleo.
4. Cuánto Te Quiero (https://cuanto-te-quiero.vercel.app/): Tienda e-commerce infantil de alta concurrencia y velocidad instantánea.
5. Dulce Valentín (https://dulcevalentin.com.ar/): E-commerce mayorista de indumentaria, calzado, lencería y bebés para revendedoras y comercios de todo el país, con catálogo por categorías, carrito, pedidos con seguimiento y Club Mayorista.
6. Rey de Reyes (https://reydreyes.ar/): Tienda online de una importadora directa de indumentaria en Rosario, con carrito, rastreo de pedidos y niveles de cliente (Bronce, Plata, Oro y Platinum) con descuentos escalonados.

Servicios:
- Software a medida, SaaS y paneles de gestión con Next.js, React, TypeScript y PostgreSQL.
- Agentes de IA autónomos que atienden y concretan ventas conectados a bases de datos.
- Posicionamiento SEO y GEO (Generative Engine Optimization) para aparecer en Google, ChatGPT y Perplexity.

Contacto:
- WhatsApp: +54 9 341 641-9999
- Enlace directo: https://wa.me/5493416419999
- Correo: neocoresystem@gmail.com
`;

// En WhatsApp la persona ya está escribiendo por WhatsApp y su número ya lo tenemos.
export const WHATSAPP_EXTRA = `
ESTÁS RESPONDIENDO POR WHATSAPP (no en la web):
- La persona ya te está escribiendo por WhatsApp: no le pases links de wa.me ni le pidas su teléfono, ya lo tenemos. Si hace falta, pedile solo su nombre y el horario en que prefiere que la contacten.
- Escribí como en un chat de WhatsApp: corto, cálido, en castellano rioplatense.
- Este mismo WhatsApp funciona con la vía oficial de Meta y un asistente de IA, sin que el negocio deje de usar la app de WhatsApp Business en el celular. Si preguntan cómo funciona o si lo pueden tener en su negocio, contalo como ejemplo vivo: es justamente uno de los servicios de Neo Core Sys.
- Si piden hablar con una persona, deciles que en breve les escribe alguien del equipo.
`;

export type ChatMessage = { role: "user" | "assistant"; content: string };

/** Respuesta del asistente, o null si no hay IA configurada o falló. */
export type Usage = {request_id:string;model:string;input_tokens:number;output_tokens:number;cost_usd:number|null};
type Meter = (usage:Usage)=>Promise<void>;
export async function askNeoAssistant(messages: ChatMessage[], extraSystem = "", meter?: Meter): Promise<string | null> {
  return askConfiguredAssistant(messages, SYSTEM_PROMPT + extraSystem, null, meter);
}

export async function askConfiguredAssistant(messages: ChatMessage[], system: string, configuredModel?: string | null, meter?:Meter): Promise<string | null> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return null;
  const model = configuredModel?.trim() || process.env.OPENROUTER_MODEL || "google/gemini-3.7-flash";

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://neo-core-sys.com.ar",
      "X-Title": "Neo Core Sys",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: system }, ...messages.slice(-8)],
      temperature: 0.65,
      // Con margen: algunos modelos gastan parte en "pensar" y la respuesta salía cortada a la mitad.
      max_tokens: 1500,
      reasoning: { effort: "low" },
    }),
    signal: AbortSignal.timeout(40000),
  });

  if (!response.ok) {
    console.error("OpenRouter API Error:", response.status);
    return null;
  }
  const data = await response.json();
  const u = data.usage;
  if (meter && Number.isSafeInteger(u?.prompt_tokens) && Number.isSafeInteger(u?.completion_tokens)) {
    await meter({
      request_id:data.id || crypto.randomUUID(), model:data.model || model,
      input_tokens:u.prompt_tokens, output_tokens:u.completion_tokens,
      cost_usd:typeof u.cost==="number" && u.cost>=0 ? u.cost : null
    }).catch(()=>console.error("[ia] No se pudo registrar el consumo"));
  }
  const choice = data.choices?.[0];
  if (choice?.finish_reason === "length") console.warn("[neo-asistente] respuesta cortada por largo", data.usage);
  return choice?.message?.content?.trim() || null;
}
