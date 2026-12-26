/* =============================================
   siteConfig.ts — Datos centralizados editables
   ============================================= */

export const SITE = {
  name: 'Jonathan Esteban',
  domain: 'jonathanesteban.es',
  domainB2B: 'jonathanesteban.dev',
  url: 'https://jonathanesteban.es',
  description:
    'Soporte técnico informático en L\'Hospitalet de Llobregat, Barcelona y remoto. Diagnóstico honesto, garantía de servicio y seguimiento a las 48h.',
  locale: 'es_ES',
  lang: 'es',
  ogImage: '/og-image.jpg',
} as const;

export const CONTACT = {
  email: 'hola@jonathanesteban.es',
  phone: '+34 614 739 345',
  whatsapp: '+34614739345',
  whatsappLink: 'https://wa.me/34614739345?text=Hola%20Jonathan%2C%20quiero%20consultar%20por%20tus%20servicios%20de%20soporte%20inform%C3%A1tico.',
  address: {
    city: "L'Hospitalet de Llobregat",
    province: 'Barcelona',
    region: 'Cataluña',
    country: 'España',
  },
  serviceArea: ["L'Hospitalet de Llobregat", 'Barcelona'],
  hours: [
    { day: 'Lunes a Viernes', hours: '10:00 – 14:00 / 16:00 – 20:00' },
    { day: 'Sábado', hours: '10:00 – 14:00' },
    { day: 'Domingo', hours: 'Cerrado' },
  ],
} as const;

export const SOCIAL = {
  youtube: 'https://www.youtube.com/@soporteit.jonathan',
  tiktok: 'https://www.tiktok.com/@soporteit.jonathan',
  instagram: 'https://www.instagram.com/soporteit.jonathan',
  facebook: 'https://www.facebook.com/jonathanesteban.dev/',
  linkedin: 'https://linkedin.com/in/jonathanesteban',
  googleMaps: 'https://g.co/kgs/your-google-profile',
} as const;

export const NAV_LINKS = [
  { label: 'Particulares', href: '/particulares' },
  { label: 'Empresas', href: '/empresas' },
  { label: 'Tarifas', href: '/#tarifas' },
  { label: 'FAQ', href: '/#faq' },
] as const;

export const HERO = {
  badge: 'Atención en L\'Hospitalet, Barcelona y remoto',
  title: 'Tu técnico informático de confianza, sin rodeos ni letra pequeña',
  subtitle:
    'Diagnóstico claro, presupuesto sin compromiso y seguimiento hasta que todo funcione. Para particulares y empresas en L\'Hospitalet, Barcelona y online.',
  ctaPrimary: 'Consultar por WhatsApp',
  ctaSecondary: 'Ver tarifas transparentes',
  trustStrip: [
    'Diagnóstico honesto',
    'Garantía de servicio',
    'Seguimiento a las 48h',
  ],
} as const;

export const SERVICES = {
  individuals: {
    title: 'Para particulares',
    description: 'Tu ordenador, portátil o dispositivo doméstico al 100%. Sin tecnicismos, sin sorpresas.',
    items: [
      { icon: 'Monitor', label: 'Limpieza y optimización', description: 'Eliminamos virus, caché y programas innecesarios para que vuele.' },
      { icon: 'Wrench', label: 'Reparación y montaje', description: 'Desde cambiar una pantalla rota hasta montar tu PC desde cero.' },
      { icon: 'Wifi', label: 'Red doméstica y WiFi', description: 'Cobertura total en casa. Sin zonas muertas ni cortes.' },
      { icon: 'Shield', label: 'Protección y privacidad', description: 'Antivirus, copias de seguridad y configuración segura.' },
    ],
  },
  businesses: {
    title: 'Para pymes y autónomos',
    description: 'Soporte informático profesional con mantenimiento mensual, redes, licencias y correo corporativo.',
    items: [
      { icon: 'Headphones', label: 'Helpdesk y soporte remoto', description: 'Asistencia rápida sin desplazamientos para urgencias diarias.' },
      { icon: 'Network', label: 'Redes y cableado estructurado', description: 'Infraestructura de red profesional para tu oficina o local.' },
      { icon: 'Key', label: 'Licencias originales', description: 'Microsoft 365, antivirus corporativo y software legalizado.' },
      { icon: 'Mail', label: 'Correo corporativo', description: 'Configuración de email profesional con tu propio dominio.' },
      { icon: 'Server', label: 'Mantenimiento mensual', description: 'Plan de revisión periódica, actualizaciones y soporte prioritario.' },
      { icon: 'Cloud', label: 'Cloud y backups', description: 'Copias de seguridad automáticas y migración a la nube.' },
    ],
  },
} as const;

export const PRICING = [
  {
    name: 'Diagnóstico Express',
    price: '0 €',
    description: 'Presupuesto sin compromiso. Solo pagas si aceptas.',
    features: ['Revisión completa del equipo', 'Informe claro del estado', 'Presupuesto detallado', 'Sin compromiso'],
    popular: false,
  },
  {
    name: 'Reparación y Mantenimiento',
    price: 'Desde 35 €',
    description: 'Para particulares. Precio cerrado antes de empezar.',
    features: ['Limpieza física y de software', 'Eliminación de virus y malware', 'Optimización de rendimiento', 'Garantía de 30 días', 'Seguimiento a las 48h'],
    popular: true,
  },
  {
    name: 'Mantenimiento Mensual',
    price: 'Desde 65 €/mes',
    description: 'Para pymes y autónomos. Soporte continuo sin sorpresas.',
    features: ['Soporte remoto ilimitado', '2 visitas presenciales al mes', 'Actualizaciones y parches', 'Copias de seguridad', 'Descuento en hardware', 'Atención prioritaria'],
    popular: false,
  },
] as const;

export const TRUST_STEPS = [
  {
    step: 1,
    title: 'Diagnóstico claro previo',
    description: 'Te explico qué ocurre, por qué ocurre y cómo lo soluciono. Sin tecnicismos y sin compromiso.',
    icon: 'Search',
  },
  {
    step: 2,
    title: 'Solución con garantía',
    description: 'Si aceptas el presupuesto, lo resuelvo con garantía de servicio. No pagas hasta que funcione.',
    icon: 'ShieldCheck',
  },
  {
    step: 3,
    title: 'Seguimiento a las 48h',
    description: 'A los dos días me paso para confirmar que todo sigue funcionando perfectamente.',
    icon: 'HeartHandshake',
  },
] as const;

export const REVIEWS = [
  {
    name: 'María García',
    text: 'Rápidísimo y muy profesional. Me salvó el ordenador con todos los datos intactos. Muy recomendable.',
    rating: 5,
  },
  {
    name: 'Carlos López',
    text: 'Gestiona toda la red de nuestra oficina. Servicio impecable y siempre disponible cuando surge algo.',
    rating: 5,
  },
  {
    name: 'Ana Martínez',
    text: 'Me configuró el correo corporativo y me explicó todo paso a paso. Muy paciente y claro.',
    rating: 5,
  },
] as const;

export const FAQ = [
  {
    question: '¿Cuánto cuesta un diagnóstico?',
    answer: 'El diagnóstico es completamente gratuito y sin compromiso. Te reviso el equipo, te explico qué necesita y te doy un presupuesto cerrado. Solo pagas si aceptas.',
  },
  {
    question: '¿Atendéis en toda Barcelona?',
    answer: 'Sí, cubrimos L\'Hospitalet de Llobregat y toda Barcelona. También ofrecemos soporte remoto para toda España.',
  },
  {
    question: '¿Qué incluye el mantenimiento mensual?',
    answer: 'El plan incluye soporte remoto ilimitado, 2 visitas presenciales al mes, actualizaciones, copias de seguridad y atención prioritaria. Ideal para pymes y autónomos.',
  },
  {
    question: '¿Trabajáis con particulares?',
    answer: 'Por supuesto. Desde arreglar un portátil lento hasta montar un PC gaming o configurar la WiFi de casa. Todo explicado sin tecnicismos.',
  },
  {
    question: '¿Garantizáis las reparaciones?',
    answer: 'Sí, todas las reparaciones tienen garantía de 30 días. Si algo no funciona correctamente, lo revisamos sin coste adicional.',
  },
  {
    question: '¿Usáis software original?',
    answer: 'Sí, solo instalamos licencias originales de Microsoft 365, antivirus y demás software. No trabajamos con versiones piratas.',
  },
  {
    question: '¿Cuánto tardáis en responder?',
    answer: 'Para soporte remoto solemos responder en menos de 2 horas en horario laboral. Para visitas presenciales, solemos concertar cita en 24-48h.',
  },
  {
    question: '¿Ofrecéis servicios para autónomos?',
    answer: 'Sí, tenemos planes específicos para autónomos que incluyen soporte remoto, configuración de correo corporativo y asesoría tecnológica.',
  },
] as const;

export const B2B_BRIDGE = {
  title: '¿Buscas desarrollo Full-Stack, automatización o Agentes de IA?',
  description:
    'Además del soporte técnico, desarrollo soluciones digitales a medida: automatización de procesos, chatbots con IA, aplicaciones web y mucho más.',
  cta: 'Visitar jonathanesteban.dev',
  href: 'https://jonathanesteban.dev',
  internalHref: '/ia-automatizacion',
} as const;

export const FOOTER = {
  copyright: `© ${new Date().getFullYear()} Jonathan Esteban. Todos los derechos reservados.`,
  legalLinks: [
    { label: 'Aviso Legal', href: '/aviso-legal' },
    { label: 'Política de Privacidad', href: '/politica-privacidad' },
    { label: 'Política de Cookies', href: '/politica-cookies' },
  ],
} as const;
