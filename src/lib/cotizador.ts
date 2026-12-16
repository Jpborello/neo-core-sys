/**
 * Valores de la calculadora de costos (/calculadora-costo-software y artículo de costos).
 * TODOS los números viven acá: para ajustar precios o plazos se edita solo este archivo.
 * Precios en USD, plazos en semanas. Son rangos orientativos, nunca un presupuesto cerrado.
 */

export interface TipoProyecto {
  id: string;
  label: string;
  ejemplo: string;
  min: number;
  max: number;
  semanasMin: number;
  semanasMax: number;
}

export interface Tamano {
  id: string;
  label: string;
  detalle: string;
  factorPrecio: number;
  factorSemanas: number;
}

export interface Extra {
  id: string;
  label: string;
  min: number;
  max: number;
  semanas: number;
  /** Tipos de proyecto donde no tiene sentido ofrecerlo. */
  noAplicaA?: string[];
}

export const TIPOS: TipoProyecto[] = [
  { id: "web", label: "Sitio web institucional", ejemplo: "Presentar tu empresa, servicios y contacto", min: 900, max: 1800, semanasMin: 2, semanasMax: 4 },
  { id: "tienda", label: "Tienda online", ejemplo: "Venta al público con carrito y pagos", min: 2000, max: 4000, semanasMin: 4, semanasMax: 7 },
  { id: "mayorista", label: "Tienda mayorista B2B", ejemplo: "Listas por cliente, mínimos de compra y stock", min: 3500, max: 7000, semanasMin: 6, semanasMax: 10 },
  { id: "gestion", label: "Sistema de gestión", ejemplo: "Stock, clientes, turnos, gremios o administración", min: 4500, max: 10000, semanasMin: 8, semanasMax: 16 },
  { id: "app", label: "App móvil", ejemplo: "Android e iOS, publicada en las tiendas", min: 4000, max: 9000, semanasMin: 8, semanasMax: 14 },
  { id: "bot", label: "Bot de WhatsApp con IA", ejemplo: "Atiende, consulta stock y toma pedidos", min: 1500, max: 3500, semanasMin: 3, semanasMax: 6 },
];

export const TAMANOS: Tamano[] = [
  { id: "chico", label: "Chico", detalle: "Lo esencial, un solo tipo de usuario", factorPrecio: 0.7, factorSemanas: 0.8 },
  { id: "mediano", label: "Mediano", detalle: "Panel de administración y varias secciones", factorPrecio: 1, factorSemanas: 1 },
  { id: "grande", label: "Grande", detalle: "Varios roles, reportes y muchos módulos", factorPrecio: 1.6, factorSemanas: 1.4 },
];

export const EXTRAS: Extra[] = [
  { id: "mp", label: "Cobros con Mercado Pago", min: 300, max: 600, semanas: 1 },
  { id: "afip", label: "Facturación electrónica (ARCA/AFIP)", min: 600, max: 1200, semanas: 2 },
  { id: "whatsapp", label: "WhatsApp o asistente con IA", min: 800, max: 1800, semanas: 2, noAplicaA: ["bot"] },
  { id: "envios", label: "Envíos (Andreani, Correo, etc.)", min: 400, max: 900, semanas: 1 },
  { id: "integracion", label: "Conexión con otro sistema", min: 700, max: 1500, semanas: 2 },
];

/** Recargo por urgencia: más gente trabajando a la vez, menos semanas. */
export const URGENCIA = { factorPrecio: 1.25, factorSemanas: 0.75 };

export interface Seleccion {
  tipo: string;
  tamano: string;
  extras: string[];
  urgente: boolean;
}

export const SELECCION_INICIAL: Seleccion = { tipo: "tienda", tamano: "mediano", extras: ["mp"], urgente: false };

const redondear = (n: number) => Math.round(n / 100) * 100;

export function calcular(s: Seleccion) {
  const tipo = TIPOS.find((t) => t.id === s.tipo) ?? TIPOS[0];
  const tamano = TAMANOS.find((t) => t.id === s.tamano) ?? TAMANOS[1];
  const extras = EXTRAS.filter((e) => s.extras.includes(e.id) && !e.noAplicaA?.includes(tipo.id));
  const fp = s.urgente ? URGENCIA.factorPrecio : 1;
  const fs = s.urgente ? URGENCIA.factorSemanas : 1;
  const sumaExtras = (k: "min" | "max" | "semanas") => extras.reduce((a, e) => a + e[k], 0);

  return {
    tipo,
    tamano,
    extras,
    min: redondear((tipo.min * tamano.factorPrecio + sumaExtras("min")) * fp),
    max: redondear((tipo.max * tamano.factorPrecio + sumaExtras("max")) * fp),
    semanasMin: Math.max(1, Math.ceil((tipo.semanasMin * tamano.factorSemanas + sumaExtras("semanas") / 2) * fs)),
    semanasMax: Math.max(2, Math.ceil((tipo.semanasMax * tamano.factorSemanas + sumaExtras("semanas")) * fs)),
  };
}

export const formatoUsd = (n: number) => `USD ${n.toLocaleString("es-AR")}`;
