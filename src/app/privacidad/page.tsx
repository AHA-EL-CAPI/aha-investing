import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de privacidad | AHA Investing',
  description: 'Política de privacidad de las herramientas de comentarios, mensajes y publicación de AHA Investing.',
};

export default function Privacidad() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 20px', lineHeight: 1.6 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Política de privacidad</h1>
      <p style={{ opacity: 0.7, marginBottom: 24 }}>AHA Investing · «AHA Comentarios YouTube» y «AHA Comentarios» · Actualizada el 13 de diciembre de 2026</p>
      <h2 style={{ fontWeight: 600, marginTop: 20 }}>Qué es</h2>
      <p>«AHA Comentarios YouTube» es una herramienta de uso personal del titular del canal AHA Investing. No es un servicio abierto al público ni tiene otros usuarios.</p>
      <h2 style={{ fontWeight: 600, marginTop: 20 }}>Qué hace</h2>
      <p>Usa la API de YouTube solo para leer y responder los comentarios de los propios canales del titular, y para moderarlos (por ejemplo, ocultar spam). No accede a canales ajenos.</p>
      <h2 style={{ fontWeight: 600, marginTop: 20 }}>Qué datos guarda</h2>
      <p>En «AHA Comentarios YouTube», las credenciales de acceso quedan únicamente en el computador del titular. Los comentarios que se leen se procesan en ese mismo computador; no se almacenan datos de terceros en servidores externos, no se venden, no se comparten y no se usan para publicidad.</p>
      <h2 style={{ fontWeight: 600, marginTop: 20 }}>Servicios de Google</h2>
      <p>El uso de la información recibida de las API de Google se ajusta a la <a href="https://developers.google.com/terms/api-services-user-data-policy">Política de datos de usuario de los servicios de API de Google</a>, incluidos los requisitos de uso limitado. El titular puede revocar el acceso en cualquier momento desde la configuración de su cuenta de Google.</p>
      <h2 style={{ fontWeight: 600, marginTop: 20 }}>Facebook e Instagram</h2>
      <p>La herramienta «AHA Comentarios» usa las API de Meta solo en la página de Facebook y la cuenta de Instagram del titular: publica su contenido, lee y responde comentarios, los modera y consulta métricas. Para los comentarios, las credenciales y los datos leídos quedan en el computador del titular; los comentarios pueden procesarse con un asistente de inteligencia artificial para redactar borradores de respuesta. No se venden ni se usan para publicidad.</p>
      <h2 style={{ fontWeight: 600, marginTop: 20 }}>Mensajes directos (Messenger e Instagram)</h2>
      <p>Cuando usted escribe un mensaje directo a la página de Facebook o a la cuenta de Instagram de AHA Investing, un asistente del titular puede recibirlo para preparar o enviar una respuesta, sobre todo cuando se trata de una sesión o de una pregunta. Se procesan el identificador de la conversación que entrega Meta, el texto de los mensajes, el aviso de que hay adjuntos y las respuestas.</p>
      <p>Intervienen estos proveedores, solo para prestar el servicio: Cloudflare (servidor y base de datos), Anthropic (inteligencia artificial que clasifica los mensajes y redacta borradores) y Telegram (aviso privado al titular, con el mensaje y el borrador). Las respuestas automáticas se identifican como tales.</p>
      <p>Los mensajes y borradores guardados en la base de datos se borran a los 30 días. El registro de interesados en una sesión (identificador de la conversación, motivo y estado) se conserva hasta que usted pida borrarlo. Los avisos de Telegram permanecen en el chat privado del titular hasta que él los borre. Estos datos no se venden ni se usan para publicidad.</p>
      <h2 style={{ fontWeight: 600, marginTop: 20 }}>Eliminación de datos</h2>
      <p>Si quiere que se borre un comentario, un mensaje o un dato suyo guardado por estas herramientas, escriba al contacto de abajo.</p>
      <h2 style={{ fontWeight: 600, marginTop: 20 }}>Contacto</h2>
      <p>WhatsApp de negocio: +57 315 494 5352.</p>
      <section id="formulario" style={{ marginTop: 40, paddingTop: 16, borderTop: '1px solid rgba(128,128,128,.35)', scrollMarginTop: 16 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700 }}>Formulario previo a la sesión</h2>
        <p style={{ opacity: 0.7, marginBottom: 12 }}>Vigente desde el 14 de diciembre de 2026</p>
        <p>Responsable: Alejandro Hernández Arboleda, persona natural (AHA Investing), WhatsApp 315 494 5352. Con su autorización (Ley 1581 de 2012) tratamos sus respuestas y, si los adjunta, su historia laboral y la clave del PDF, solo para preparar el análisis de su sesión. Los recibimos por servicios de Google y los analizamos en nuestro equipo con herramientas de Google y de inteligencia artificial, que pueden procesarlos fuera de Colombia. El aviso de que llegó su envío, solo con su nombre, pasa por un servicio de mensajería. No los vendemos ni compartimos. Se borran de Google en máximo 30 días (más hasta 30 en papelera) y, al terminar el análisis, eliminamos sus datos; solo queda la estructura anónima del documento. Puede conocer, actualizar, rectificar y suprimir sus datos, revocar la autorización, pedir prueba de ella y quejarse ante la SIC, escribiendo al WhatsApp 315 494 5352.</p>
      </section>
      <p style={{ marginTop: 32 }}><Link href="/">Volver al inicio</Link></p>
    </main>
  );
}
