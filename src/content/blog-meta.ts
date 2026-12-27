export interface BlogArticleMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  category: string;
  readTime: string;
}

export const blogArticles: BlogArticleMeta[] = [
  {
    slug: "pagar-menos-correr-local-guia-2026",
    title: "Pagar menos para correr IA local: guía de hardware en 2026",
    description:
      "Qué modelos abiertos corren en una tarjeta de 24 GB, cómo se comparan con las APIs en precio y calidad, cuándo conviene tener el modelo en casa y precios de diciembre de 2026.",
    date: "2026-12-27",
    dateLabel: "27 dic 2026",
    category: "Inteligencia Artificial",
    readTime: "15 min",
  },
  {
    slug: "rtx-3090-ia-local-mediciones-reales",
    title: "RTX 3090 para IA local: mediciones reales en una máquina de 24 GB",
    description:
      "Medimos una RTX 3090 de 24 GB con un 4B, un denso de 30B y un MoE de 35B: qué son esos modelos, tokens por segundo, VRAM, consumo y ejemplos de uso.",
    date: "2026-12-27",
    dateLabel: "27 dic 2026",
    category: "Inteligencia Artificial",
    readTime: "13 min",
  },
  {
    slug: "cuanto-cuesta-pagina-web-chile-2026",
    title: "Cuánto cuesta hacer una página web en Chile en 2026",
    description:
      "Qué incluye cada tramo de precio, qué gastos aparecen después de la entrega y qué preguntar antes de contratar. Con precios de referencia reales.",
    date: "2026-06-03",
    dateLabel: "3 jun 2026",
    category: "Desarrollo Web",
    readTime: "4 min",
  },
  {
    slug: "wordpress-vs-codigo-a-medida",
    title: "WordPress o código a medida: qué conviene a tu empresa",
    description:
      "Ventajas y costos reales de cada opción: tiempos, seguridad, quién queda dueño del código y en qué casos conviene cada camino.",
    date: "2026-05-28",
    dateLabel: "28 may 2026",
    category: "Desarrollo Web",
    readTime: "4 min",
  },
  {
    slug: "ciberseguridad-pymes-chile",
    title: "Ciberseguridad para pymes en Chile: por dónde empezar",
    description:
      "Cinco medidas concretas para correo, accesos, respaldos y servidores, y cuándo conviene una revisión externa.",
    date: "2026-05-20",
    dateLabel: "20 may 2026",
    category: "Ciberseguridad",
    readTime: "3 min",
  },
  {
    slug: "ia-empresas-chile-como-empezar",
    title: "IA en tu empresa: cómo partir con un piloto que se pueda medir",
    description:
      "Cómo elegir un proceso, armar un piloto de dos semanas y medir si ahorra tiempo antes de escalar.",
    date: "2026-05-15",
    dateLabel: "15 may 2026",
    category: "Inteligencia Artificial",
    readTime: "3 min",
  },
];

export function formatBlogDate(isoDate: string): string {
  const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return `${day} ${months[month - 1]} ${year}`;
}
