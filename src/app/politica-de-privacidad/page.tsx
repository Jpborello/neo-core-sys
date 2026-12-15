import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import styles from "./Privacy.module.css";

const UPDATED = "15 de diciembre de 2026";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Qué datos personales trata Neo Core Sys, para qué los usa, con quién los comparte, cuánto tiempo los guarda y cómo pedir que se eliminen.",
  alternates: { canonical: "/politica-de-privacidad" },
};

const TOC = [
  { id: "responsable", title: "Quiénes somos" },
  { id: "alcance", title: "A quién se aplica" },
  { id: "datos", title: "Qué datos tratamos" },
  { id: "meta", title: "Datos de Meta y WhatsApp" },
  { id: "finalidades", title: "Para qué los usamos" },
  { id: "proveedores", title: "Con quién los compartimos" },
  { id: "transferencias", title: "Transferencias internacionales" },
  { id: "conservacion", title: "Cuánto tiempo los guardamos" },
  { id: "seguridad", title: "Seguridad" },
  { id: "derechos", title: "Tus derechos" },
  { id: "eliminacion", title: "Cómo pedir que borremos tus datos" },
  { id: "menores", title: "Menores de edad" },
  { id: "cambios", title: "Cambios en esta política" },
  { id: "contacto", title: "Contacto" },
];

const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;

export default function PrivacyPolicyPage() {
  return (
    <article className={`container ${styles.page}`}>
      <nav className={styles.breadcrumbs} aria-label="Miga de pan">
        <Link href="/">Inicio</Link>
        <span>/</span>
        <span aria-current="page">Política de privacidad</span>
      </nav>

      <header className={styles.header}>
        <h1 className={styles.title}>Política de privacidad</h1>
        <p className={styles.updated}>Última actualización: {UPDATED}</p>
        <p className={styles.intro}>
          En Neo Core Sys desarrollamos y operamos sistemas para comercios y empresas: tiendas online,
          paneles de administración, sistemas de gestión y asistentes de atención por WhatsApp y por
          chat web. Esta política explica qué datos personales tratamos, para qué los usamos, con quién
          los compartimos, cuánto tiempo los guardamos y cómo podés ejercer tus derechos.
        </p>
      </header>

      <div className={styles.body}>
        <nav className={styles.toc} aria-label="Contenido">
          <p className={styles.tocTitle}>Contenido</p>
          <ol className={styles.tocList}>
            {TOC.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="responsable" className={styles.section}>
          <h2>1. Quiénes somos</h2>
          <p>
            Neo Core Sys es el nombre comercial de <strong>Juan Pablo Borello</strong>, con domicilio
            en Rosario, provincia de Santa Fe, República Argentina.
          </p>
          <ul>
            <li>
              Sitio web: <Link href="/">neo-core-sys.com.ar</Link>
            </li>
            <li>Correo de contacto: {mail}</li>
          </ul>
        </section>

        <section id="alcance" className={styles.section}>
          <h2>2. A quién se aplica</h2>
          <p>Esta política se aplica a tres situaciones distintas:</p>
          <ul>
            <li>
              <strong>Visitantes de este sitio</strong>: las personas que nos escriben por el
              formulario de contacto o por el chat de neo-core-sys.com.ar. Respecto de esos datos somos{" "}
              <strong>responsables</strong> del tratamiento.
            </li>
            <li>
              <strong>Nuestros clientes</strong>: los comercios y empresas que contratan nuestros
              servicios, y las personas que los representan. Respecto de sus datos de contacto, de
              facturación y de sus cuentas, también somos <strong>responsables</strong>.
            </li>
            <li>
              <strong>Los clientes de nuestros clientes</strong>: las personas que compran en una tienda
              que desarrollamos, o que le escriben a un comercio por WhatsApp o por el chat de su sitio
              web. Sobre esos datos actuamos como <strong>encargados del tratamiento</strong>: los
              tratamos solo por cuenta y siguiendo las instrucciones del comercio, que es el
              responsable. Si sos cliente de un comercio, también te aplica la política de privacidad
              de ese comercio.
            </li>
          </ul>
        </section>

        <section id="datos" className={styles.section}>
          <h2>3. Qué datos tratamos</h2>
          <h3>De los visitantes de este sitio</h3>
          <ul>
            <li>
              Lo que completás en el formulario de contacto: nombre o empresa, correo, teléfono, tipo
              de proyecto y mensaje.
            </li>
            <li>
              Los mensajes que escribís en el chat del sitio y, si nos lo das, tu número de teléfono
              para que te contactemos.
            </li>
          </ul>
          <h3>De nuestros clientes (comercios)</h3>
          <ul>
            <li>Nombre, razón social, CUIT, domicilio, teléfono y correo electrónico.</li>
            <li>Usuarios y accesos al panel de administración.</li>
            <li>
              Datos de configuración de los servicios conectados: cuenta de WhatsApp Business, cuenta
              de Mercado Pago, dominio y similares.
            </li>
          </ul>
          <h3>De los clientes de nuestros clientes</h3>
          <ul>
            <li>
              <strong>Datos de contacto</strong>: nombre, número de teléfono, correo electrónico y, si
              hay envío, dirección de entrega.
            </li>
            <li>
              <strong>Mensajes</strong>: el contenido de las conversaciones por WhatsApp o por el chat
              del sitio web con el comercio, incluidos textos, audios, imágenes y otros archivos que se
              envíen, con su fecha y hora.
            </li>
            <li>
              <strong>Datos de compras</strong>: productos, importes, estado del pedido y del pago. No
              guardamos números completos de tarjetas: los pagos con tarjeta los procesa Mercado Pago.
            </li>
            <li>
              <strong>Datos técnicos</strong>: dirección IP y datos básicos del navegador, que usamos
              para el funcionamiento del sitio, la seguridad y para prevenir abusos (por ejemplo,
              limitar la cantidad de mensajes por minuto).
            </li>
          </ul>
        </section>

        <section id="meta" className={styles.section}>
          <h2>4. Datos que obtenemos a través de Meta y WhatsApp</h2>
          <p>
            Nuestra aplicación usa la <strong>Plataforma de WhatsApp Business</strong> (WhatsApp Cloud
            API) y el <strong>Inicio de sesión con Facebook para empresas</strong> de Meta Platforms,
            Inc. para que un comercio pueda conectar su número de WhatsApp Business a nuestro sistema.
          </p>
          <p>
            Cuando un comercio conecta su cuenta, con su autorización expresa obtenemos y guardamos:
          </p>
          <ul>
            <li>
              Los identificadores de su cuenta de WhatsApp Business y de su número de teléfono, y el
              número que se muestra a sus clientes.
            </li>
            <li>
              Un token de acceso que nos permite enviar y recibir mensajes en nombre del comercio. Lo
              guardamos cifrado.
            </li>
            <li>
              Los mensajes que sus clientes le envían al número conectado, los que el comercio responde
              desde su teléfono y los que envía el sistema. También el estado de la cuenta y la calidad
              del número.
            </li>
            <li>
              Si el comercio usa la coexistencia con la app WhatsApp Business, y solo si lo autoriza al
              conectar, sus contactos y el historial reciente de conversaciones que Meta pone a
              disposición durante la conexión.
            </li>
          </ul>
          <p>
            Usamos estos datos <strong>únicamente</strong> para prestarle el servicio a ese comercio:
            mostrar sus conversaciones en su panel, responder automáticamente las consultas con el
            asistente que el comercio activó, avisarle cuando una conversación necesita atención de una
            persona y mantener la conexión funcionando. <strong>No</strong> vendemos estos datos,{" "}
            <strong>no</strong> los usamos para publicidad ni para armar perfiles, y <strong>no</strong>{" "}
            los compartimos con otros clientes. El uso de los datos recibidos de Meta respeta las
            Condiciones de la Plataforma de Meta y las Condiciones de WhatsApp Business.
          </p>
          <p>
            El comercio puede desconectar su número en cualquier momento desde su panel, o desde la
            configuración de su portfolio empresarial de Meta. Al desconectarlo dejamos de recibir
            mensajes y borramos el token de acceso.
          </p>
        </section>

        <section id="finalidades" className={styles.section}>
          <h2>5. Para qué usamos los datos</h2>
          <ul>
            <li>Responder las consultas que nos hacen por este sitio.</li>
            <li>
              Prestar los servicios contratados: tienda online, gestión de pedidos, stock, pagos,
              envíos y atención al cliente.
            </li>
            <li>
              Recibir y responder mensajes por WhatsApp y por el chat web, de forma automática con un
              asistente o a través del personal del comercio.
            </li>
            <li>
              Si una persona deja su teléfono en un chat, avisarle al comercio (o a nosotros) para que
              la contacte.
            </li>
            <li>Procesar y conciliar pagos con Mercado Pago.</li>
            <li>Mantener la seguridad, prevenir fraudes y abusos, y resolver problemas técnicos.</li>
            <li>Cumplir obligaciones legales e impositivas.</li>
            <li>Comunicarnos con nuestros clientes por temas del servicio.</li>
          </ul>
          <p>
            Tratamos los datos con base en la ejecución del servicio contratado, el consentimiento de
            la persona cuando corresponde (por ejemplo, al escribirnos, al escribirle a un comercio o al
            dejar su teléfono), el cumplimiento de obligaciones legales y nuestro interés legítimo en
            mantener la seguridad de los sistemas.
          </p>
          <h3>Asistentes automáticos (inteligencia artificial)</h3>
          <p>
            El chat de este sitio y algunos asistentes que usan nuestros clientes responden mensajes
            automáticamente. Para generar cada respuesta, el contenido reciente de la conversación y la
            información del negocio (productos, precios, horarios) se envían a un proveedor de modelos
            de lenguaje. No usamos las conversaciones para entrenar modelos propios. La persona siempre
            puede pedir hablar con alguien.
          </p>
        </section>

        <section id="proveedores" className={styles.section}>
          <h2>6. Con quién compartimos los datos</h2>
          <p>
            Solo compartimos datos con los proveedores que necesitamos para prestar el servicio, y que
            los tratan por nuestra cuenta:
          </p>
          <ul>
            <li>
              <strong>Meta Platforms, Inc. / WhatsApp LLC</strong>: envío y recepción de mensajes de
              WhatsApp.
            </li>
            <li>
              <strong>Supabase</strong>: base de datos y almacenamiento de archivos.
            </li>
            <li>
              <strong>Vercel</strong>: alojamiento de los sitios y sistemas.
            </li>
            <li>
              <strong>OpenRouter y los proveedores de modelos de lenguaje que utiliza</strong>:
              generación de las respuestas de los asistentes automáticos.
            </li>
            <li>
              <strong>Mercado Pago</strong>: procesamiento de pagos.
            </li>
            <li>
              <strong>Google (Gmail)</strong> y <strong>Telegram</strong>: recepción de los avisos
              internos cuando alguien nos escribe por el formulario o el chat de este sitio.
            </li>
          </ul>
          <p>
            También podemos revelar datos si una autoridad competente nos lo exige conforme a la ley. No
            vendemos ni alquilamos datos personales.
          </p>
        </section>

        <section id="transferencias" className={styles.section}>
          <h2>7. Transferencias internacionales</h2>
          <p>
            Algunos de estos proveedores guardan o procesan datos en servidores fuera de la Argentina,
            principalmente en los Estados Unidos. En esos casos exigimos que apliquen medidas de
            protección adecuadas, conforme a la Ley 25.326 y a las disposiciones de la Agencia de Acceso
            a la Información Pública.
          </p>
        </section>

        <section id="conservacion" className={styles.section}>
          <h2>8. Cuánto tiempo guardamos los datos</h2>
          <ul>
            <li>
              <strong>Consultas recibidas por este sitio</strong>: mientras dure la conversación
              comercial y hasta 2 años después, salvo que pidas antes que las borremos.
            </li>
            <li>
              <strong>Datos de los comercios</strong>: mientras dure la relación comercial y, después,
              el tiempo que exijan las normas impositivas y legales.
            </li>
            <li>
              <strong>Conversaciones y datos de los clientes de los comercios</strong>: mientras el
              comercio use el servicio, o hasta que el comercio o la persona pidan borrarlos. Al
              terminar el servicio con un comercio, borramos o le devolvemos sus datos dentro de los 90
              días, salvo los que debamos conservar por ley.
            </li>
            <li>
              <strong>Tokens de acceso de Meta</strong>: hasta que el comercio desconecte su cuenta.
            </li>
            <li>
              <strong>Registros técnicos y de seguridad</strong>: por períodos cortos, normalmente menos
              de 90 días.
            </li>
          </ul>
        </section>

        <section id="seguridad" className={styles.section}>
          <h2>9. Seguridad</h2>
          <p>
            Aplicamos medidas técnicas y organizativas razonables: conexiones cifradas (HTTPS), tokens y
            credenciales cifrados, acceso restringido por usuario y rol, verificación de firma de los
            avisos que recibimos de Meta y de Mercado Pago, y copias de seguridad de las bases de datos.
            Ningún sistema es infalible. Si ocurriera un incidente que afecte datos personales,
            avisaremos a los afectados y a las autoridades cuando corresponda.
          </p>
        </section>

        <section id="derechos" className={styles.section}>
          <h2>10. Tus derechos</h2>
          <p>
            Conforme a la Ley 25.326 de Protección de los Datos Personales, podés pedir{" "}
            <strong>acceder</strong> a tus datos, <strong>rectificarlos</strong>,{" "}
            <strong>actualizarlos</strong> o <strong>suprimirlos</strong>, y retirar tu consentimiento.
            El derecho de acceso es gratuito si lo ejercés con intervalos no menores a seis meses, salvo
            que acredites un interés legítimo. Respondemos dentro de los plazos legales: 10 días
            corridos para el acceso y 5 días hábiles para rectificación o supresión.
          </p>
          <p>
            Si sos cliente de un comercio que usa nuestros sistemas, podés dirigir tu pedido al comercio
            o directamente a nosotros, y lo vamos a gestionar junto con el comercio.
          </p>
          <p className={styles.notice}>
            La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley
            N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes
            resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de
            protección de datos personales.
          </p>
        </section>

        <section id="eliminacion" className={styles.section}>
          <h2>11. Cómo pedir que borremos tus datos</h2>
          <p>
            Podés pedir que borremos tus datos personales, incluidos los que recibimos a través de Meta y
            WhatsApp:
          </p>
          <ol>
            <li>
              Escribinos a{" "}
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Eliminar mis datos")}`}>
                {SITE.email}
              </a>{" "}
              con el asunto <strong>&quot;Eliminar mis datos&quot;</strong>.
            </li>
            <li>
              Indicá tu nombre y el número de teléfono o correo con el que te comunicaste, y, si lo
              sabés, el comercio con el que hablaste o compraste.
            </li>
            <li>
              Podemos pedirte que confirmes que sos el titular de los datos, por ejemplo escribiéndonos
              desde ese mismo número o correo.
            </li>
            <li>
              Borramos tus datos dentro de los 30 días y te confirmamos por el mismo medio. Solo
              conservamos lo que la ley nos obligue a guardar, como los comprobantes de compras.
            </li>
          </ol>
          <p>
            <strong>Si sos un comercio</strong> y querés desconectar tu WhatsApp, usá el botón
            &quot;Desconectar&quot; de tu panel, o quitá la aplicación desde la configuración de tu
            portfolio empresarial de Meta. Para borrar todos los datos de tu cuenta, escribinos al mismo
            correo.
          </p>
        </section>

        <section id="menores" className={styles.section}>
          <h2>12. Menores de edad</h2>
          <p>
            Nuestros servicios están dirigidos a comercios y a personas mayores de edad. No recolectamos
            a sabiendas datos de menores de 18 años sin la autorización de sus padres o tutores. Si
            detectamos que lo hicimos, los borramos.
          </p>
        </section>

        <section id="cambios" className={styles.section}>
          <h2>13. Cambios en esta política</h2>
          <p>
            Podemos actualizar esta política cuando cambien nuestros servicios o la normativa.
            Publicaremos la nueva versión en esta página con su fecha de actualización. Si el cambio es
            importante, se lo avisaremos a nuestros clientes por correo.
          </p>
        </section>

        <section id="contacto" className={styles.section}>
          <h2>14. Contacto</h2>
          <p>Ante cualquier consulta sobre esta política o sobre tus datos, escribinos a {mail}.</p>
        </section>
      </div>
    </article>
  );
}
