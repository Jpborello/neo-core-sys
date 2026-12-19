import { whatsappLink } from "@/lib/site";
import styles from "./WhatsAppFloat.module.css";

/** Botón flotante de WhatsApp (abajo a la izquierda; el chat con IA va a la derecha). */
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hola! Estuve viendo la web de Neo Core Sys y quiero hacerles una consulta.")}
      className={styles.float}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      title="Escribinos por WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="currentColor">
        <path d="M16.04 3C9.4 3 4 8.33 4 14.9c0 2.3.67 4.45 1.83 6.27L4 29l8.06-1.8a12.2 12.2 0 0 0 3.98.66C22.68 27.86 28 22.53 28 15.96 28 9.4 22.68 3 16.04 3Zm0 22.6c-1.3 0-2.56-.25-3.73-.72l-.53-.21-4.78 1.06 1.1-4.55-.34-.55a9.6 9.6 0 0 1-1.52-5.2c0-5.32 4.4-9.66 9.8-9.66 5.38 0 9.75 4.6 9.75 9.99 0 5.33-4.37 9.84-9.75 9.84Zm5.35-7.24c-.29-.15-1.73-.85-2-.94-.27-.1-.46-.15-.66.14-.19.29-.76.94-.93 1.13-.17.2-.34.22-.63.07-.29-.14-1.23-.45-2.34-1.43-.87-.77-1.45-1.71-1.62-2-.17-.29-.02-.45.13-.59.13-.13.29-.34.44-.51.14-.17.19-.29.29-.48.1-.2.05-.37-.03-.51-.07-.15-.65-1.56-.9-2.14-.23-.56-.47-.48-.65-.49h-.56c-.19 0-.5.07-.77.36-.26.29-1 .98-1 2.38 0 1.41 1.03 2.77 1.17 2.96.15.19 2.02 3.06 4.9 4.29.68.29 1.22.47 1.63.6.69.21 1.31.18 1.8.11.55-.08 1.73-.7 1.97-1.38.24-.68.24-1.26.17-1.38-.07-.12-.26-.19-.55-.34Z" />
      </svg>
    </a>
  );
}
