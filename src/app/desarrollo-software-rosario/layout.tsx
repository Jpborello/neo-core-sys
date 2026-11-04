import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Desarrollo de Software a Medida en Rosario",
  description: "Software house boutique en Rosario. Desarrollamos software a medida, sistemas de gestión cloud, modernización de sistemas obsoletos y CRM con bot de IA para empresas de Rosario y la región.",
  keywords: "desarrollo de software a medida rosario, software a medida rosario, desarrollo de software rosario, empresa de software rosario, software house rosario argentina, programadores rosario, crm rosario",
  alternates: {
    canonical: "/desarrollo-software-rosario",
  },
  openGraph: {
    title: "Desarrollo de Software a Medida en Rosario | Neo Core Sys",
    description: "Sistemas web y software empresarial a medida en Rosario. Modernizamos tu operativa con código nativo, velocidad extrema y soporte local.",
    url: "/desarrollo-software-rosario",
    siteName: "Neo Core Sys",
    locale: "es_AR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Neo Core Sys" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function DesarrolloSoftwareRosarioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
