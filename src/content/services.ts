export interface ServiceItem {
  title: string;
  description: string;
  price: string;
  href: string;
}

export const services: ServiceItem[] = [
  {
    title: "Diagnóstico de sistema",
    description:
      "Revisión de código, dependencias, accesos, nube y costos. Informe técnico, resumen ejecutivo y plan de 90 días en cinco días.",
    price: "$500.000",
    href: "/servicios/diagnostico",
  },
  {
    title: "Desarrollo web y apps",
    description:
      "Sitios, portales y aplicaciones a medida, con el código en un repositorio del cliente.",
    price: "desde $690.000",
    href: "/servicios/desarrollo",
  },
  {
    title: "Automatización con IA",
    description:
      "Agentes, chatbots, RAG, automatización de procesos e IA local para datos que no pueden salir de la empresa.",
    price: "desde $300.000",
    href: "/servicios/ia",
  },
  {
    title: "Ciberseguridad",
    description:
      "Auditoría web, hardening, pentest con alcance y monitoreo mensual de seguridad y privacidad.",
    price: "desde $300.000",
    href: "/servicios/ciberseguridad",
  },
  {
    title: "Datos y monitoreo",
    description:
      "Scraping, monitoreo de precios y stock, alertas de cambio y tableros para decidir con datos que se actualizan solos.",
    price: "desde $150.000/mes",
    href: "/servicios/datos",
  },
  {
    title: "E-commerce",
    description:
      "Tienda Shopify o WooCommerce, catálogo, pagos y sincronización con Mercado Libre.",
    price: "desde $400.000",
    href: "/servicios/ecommerce",
  },
  {
    title: "SEO técnico",
    description:
      "Rastreo, indexación, Core Web Vitals y datos estructurados. Plan de acción priorizado, revisado por una persona.",
    price: "desde $150.000",
    href: "/servicios/seo",
  },
  {
    title: "Cloud y hosting",
    description:
      "Administración de servidores, despliegues, respaldos y monitoreo.",
    price: "desde $150.000/mes",
    href: "/servicios/hosting",
  },
  {
    title: "Mantención web",
    description:
      "Actualizaciones en staging, respaldo externo, monitoreo y cambios menores, con SLA de respuesta.",
    price: "desde $60.000/mes",
    href: "/servicios/mantenimiento",
  },
  {
    title: "Contenido con IA",
    description:
      "Fotos de producto, lifestyle y video corto a partir de tus fotos reales, sin estudio ni logística.",
    price: "desde $39.000",
    href: "/servicios/contenido",
  },
  {
    title: "Consultoría",
    description:
      "Revisión de arquitectura, costos de nube y deuda técnica.",
    price: "desde $150.000",
    href: "/servicios/consultoria",
  },
];
