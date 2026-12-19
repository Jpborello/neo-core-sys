import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { clientByKey, hubConfig, isHubConfigured } from "@/lib/whatsappHub";
import ConnectButton from "./ConnectButton";
import styles from "./Connect.module.css";

// Página privada: cada cliente recibe su propio link. No se indexa.
export const metadata: Metadata = {
  title: "Conectar WhatsApp",
  robots: { index: false, follow: false },
};

export default async function ConnectWhatsAppPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const client = isHubConfigured() ? await clientByKey(key).catch(() => null) : null;
  if (!client) notFound();
  const { appId, configId } = hubConfig();

  return (
    <article className={`container ${styles.page}`}>
      <p className="eyebrow">WhatsApp oficial</p>
      <h1 className={styles.title}>Conectá el WhatsApp de {client.name}</h1>
      <p className={styles.lead}>
        Vas a entrar con tu Facebook y elegir el número de <b>WhatsApp Business</b> del celular. Desde ese momento la
        asistente virtual puede responder a tus clientes, y vos seguís usando WhatsApp Business en el celular como siempre.
      </p>

      <ol className={styles.steps}>
        <li>Tené a mano el celular con WhatsApp Business.</li>
        <li>Tocá <b>Conectar WhatsApp</b> y entrá con el Facebook del negocio.</li>
        <li>Elegí tu número y aceptá. Meta te puede pedir que confirmes desde el celular.</li>
      </ol>

      <ConnectButton connectKey={key} appId={appId} configId={configId} />

      <p className={styles.note}>
        Neo Core Sys es proveedor tecnológico de Meta. Solo accedemos a la cuenta de WhatsApp Business que elijas, para
        responder y enviar avisos de tus pedidos. Podés desconectarla cuando quieras. Más información en nuestra{" "}
        <a href="/politica-de-privacidad">política de privacidad</a>.
      </p>
    </article>
  );
}
