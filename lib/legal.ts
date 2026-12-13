import type { LegalDoc } from '@/components/LegalPage';
import { SITE } from './site';

const contact = `${SITE.name}, ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip} · ${SITE.phone} · ${SITE.email}`;

export const PRIVACY: { en: LegalDoc; es: LegalDoc } = {
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      { h: 'What we collect', p: ['When you submit a tire inquiry, estimate request or contact form, we collect the information you provide: your name, phone number, email address, vehicle details, tire size, comments, preferred contact method and visit date, and any photo you choose to upload.', 'Like most websites, our hosting provider may automatically log technical information such as your IP address, browser type and pages visited, for security and performance.'] },
      { h: 'How we use it', p: ['We use your information only to respond to your request, prepare estimates, check tire availability, contact you about your visit, and run and protect this website. We do not sell your personal information.'] },
      { h: 'Who we share it with', p: ['We use trusted service providers to operate the website, store form submissions and send email notifications (for example, our web host, database provider and email delivery service). They process data on our behalf only. We may also disclose information if required by law.'] },
      { h: 'Language preference', p: ['If you switch between English and Spanish, your choice is saved in your browser (local storage and a cookie) so the site remembers it on your next visit. It contains no personal information.'] },
      { h: 'Third-party content', p: ['This site includes an embedded Google Map and links to Google, Facebook and Instagram. Those services have their own privacy policies and may set their own cookies.'] },
      { h: 'Retention and your choices', p: ['We keep inquiry records only as long as needed to serve you and for normal business records. To ask us to access, correct or delete your information, contact us using the details below.'] },
      { h: 'Contact', p: [contact] },
    ],
  },
  es: {
    title: 'Política de Privacidad',
    updated: 'Última actualización: diciembre de 2026',
    sections: [
      { h: 'Qué información recopilamos', p: ['Cuando envías una consulta de llantas, una solicitud de cotización o un mensaje, recopilamos los datos que nos proporcionas: nombre, teléfono, correo electrónico, datos del vehículo, medida de llanta, comentarios, medio de contacto y fecha de visita preferidos, y cualquier foto que decidas subir.', 'Como la mayoría de los sitios web, nuestro proveedor de hospedaje puede registrar automáticamente datos técnicos como tu dirección IP, tipo de navegador y páginas visitadas, por seguridad y rendimiento.'] },
      { h: 'Cómo la usamos', p: ['Usamos tu información solo para responder a tu solicitud, preparar cotizaciones, revisar la disponibilidad de llantas, contactarte sobre tu visita y operar y proteger este sitio. No vendemos tu información personal.'] },
      { h: 'Con quién la compartimos', p: ['Usamos proveedores de confianza para operar el sitio, guardar los formularios y enviar notificaciones por correo (por ejemplo, hospedaje web, base de datos y envío de correos). Ellos procesan los datos solo en nuestro nombre. También podemos divulgar información si la ley lo exige.'] },
      { h: 'Preferencia de idioma', p: ['Si cambias entre inglés y español, tu elección se guarda en tu navegador (almacenamiento local y una cookie) para recordarla en tu próxima visita. No contiene información personal.'] },
      { h: 'Contenido de terceros', p: ['Este sitio incluye un mapa de Google y enlaces a Google, Facebook e Instagram. Esos servicios tienen sus propias políticas de privacidad y pueden usar sus propias cookies.'] },
      { h: 'Conservación y tus opciones', p: ['Conservamos los registros de consultas solo el tiempo necesario para atenderte y para nuestros registros normales. Para pedir acceso, corrección o eliminación de tu información, contáctanos con los datos de abajo.'] },
      { h: 'Contacto', p: [contact] },
    ],
  },
};

export const TERMS: { en: LegalDoc; es: LegalDoc } = {
  en: {
    title: 'Terms of Use',
    updated: 'Last updated: December 2026',
    sections: [
      { h: 'Using this website', p: [`This website is operated by ${SITE.name} to share information about our tires, wheels and services. By using it, you agree to these terms.`] },
      { h: 'Inventory, pricing and estimates', p: ['Tire and wheel inventory changes daily. Listings, photos and prices on this site are for general information and are not an offer or guarantee of availability. Final pricing and availability are confirmed by our team.', 'Submitting a tire inquiry or estimate request does not guarantee an appointment, reserve inventory or create a contract. Estimates are free and are confirmed in person or by phone.'] },
      { h: 'Services', p: ['Some services, such as flat repairs and brake work, are subject to inspection. We may decline a repair that we believe is not safe.'] },
      { h: 'Hours', p: ['Hours shown are advertised hours and may change, including on weekends and holidays. Please call ahead to confirm.'] },
      { h: 'Content and trademarks', p: ['Site content, photos and the Tire Zone 775 name and logo belong to their respective owners. Vehicle and product brand names that appear in photos belong to their owners and do not imply endorsement or an authorized dealer relationship.'] },
      { h: 'Limitation of liability', p: ['This site is provided “as is”. To the extent permitted by law, we are not liable for damages arising from use of the website or reliance on its content.'] },
      { h: 'Contact', p: [contact] },
    ],
  },
  es: {
    title: 'Términos de Uso',
    updated: 'Última actualización: diciembre de 2026',
    sections: [
      { h: 'Uso de este sitio', p: [`Este sitio es operado por ${SITE.name} para compartir información sobre nuestras llantas, rines y servicios. Al usarlo, aceptas estos términos.`] },
      { h: 'Inventario, precios y cotizaciones', p: ['El inventario de llantas y rines cambia a diario. Los productos, fotos y precios de este sitio son informativos y no constituyen una oferta ni garantizan disponibilidad. Nuestro equipo confirma precio y disponibilidad finales.', 'Enviar una consulta o solicitud de cotización no garantiza una cita, no aparta inventario y no crea un contrato. Las cotizaciones son gratis y se confirman en persona o por teléfono.'] },
      { h: 'Servicios', p: ['Algunos servicios, como reparación de ponchaduras y frenos, están sujetos a revisión. Podemos rechazar una reparación que consideremos insegura.'] },
      { h: 'Horario', p: ['El horario mostrado es el publicado y puede cambiar, incluso en fines de semana y días festivos. Llama antes para confirmar.'] },
      { h: 'Contenido y marcas', p: ['El contenido, las fotos y el nombre y logotipo de Tire Zone 775 pertenecen a sus respectivos dueños. Las marcas de vehículos y productos que aparecen en fotos pertenecen a sus dueños y no implican respaldo ni una relación de distribuidor autorizado.'] },
      { h: 'Limitación de responsabilidad', p: ['Este sitio se ofrece “tal cual”. En la medida que lo permita la ley, no somos responsables por daños derivados del uso del sitio o de su contenido.'] },
      { h: 'Contacto', p: [contact] },
    ],
  },
};
