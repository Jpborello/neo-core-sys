/**
 * Empresas que trabajan con Neo Core Sys. Alimenta el carrusel de logos de la
 * home: cada logo enlaza al sitio en producción. Los casos con detalle propio
 * siguen en projects.ts y caseStudies.ts.
 */
export interface Client {
  name: string;
  url: string;
  /** Logo en /public/clientes. */
  logo: string;
  /** Ancho visible cuando la altura del logo queda limitada a 76 px. */
  logoWidth?: number;
  /** Rubro corto, para el texto alternativo del enlace. */
  kind: string;
}

export const CLIENTS: Client[] = [
  { name: "El Paquetero", url: "https://www.elpaquetero.com.ar/", logo: "/clientes/el-paquetero.webp", kind: "mayorista textil" },
  { name: "ATFAR", url: "https://www.atfar.com.ar/", logo: "/clientes/atfar.jpg", kind: "sindicato de trabajadores de farmacia" },
  { name: "Catalina Toys", url: "https://www.jugueteriacatalina.com.ar/", logo: "/clientes/catalina-toys.webp", logoWidth: 105, kind: "juguetería" },
  { name: "Dulce Valentín", url: "https://dulcevalentin.com.ar/", logo: "/clientes/dulce-valentin.png", kind: "mayorista de indumentaria" },
  { name: "Bicicletería La Argentina", url: "https://www.laargentinarodados.com/", logo: "/clientes/la-argentina-rodados.jpg", kind: "bicicletería" },
  { name: "Mundo Dulce", url: "https://www.mundodulce.ar/", logo: "/clientes/mundo-dulce.png", kind: "golosinería" },
  { name: "Rey de Reyes", url: "https://reydreyes.ar/", logo: "/clientes/rey-de-reyes.webp", kind: "importadora mayorista" },
  { name: "Las Manitos de Mili", url: "https://www.lasmanitosdemili.com.ar/", logo: "/clientes/las-manitos-de-mili.jpg", kind: "estudio de manicuría" },
  { name: "Salomé Indumentaria", url: "https://www.salomeind.com.ar/", logo: "/clientes/salome.png", kind: "moda femenina" },
  { name: "By Carla Belén", url: "https://www.bycarlabelen.com.ar/", logo: "/clientes/by-carla-belen.png", kind: "tienda de ropa y zapatillas" },
  { name: "Cuánto Te Quiero", url: "https://cuanto-te-quiero.vercel.app/", logo: "/clientes/cuanto-te-quiero.png", logoWidth: 57, kind: "tienda infantil" },
];
