import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "Datos y monitoreo de precios",
  description:
    "Scraping de fuentes públicas, monitoreo de precios y stock, alertas de cambio y tableros. Desde $150.000/mes + IVA.",
  keywords:
    "scraping Chile, monitoreo de precios, inteligencia de precios, datos de competencia, dashboard",
  alternates: { canonical: "/servicios/datos" },
};

export default function DatosPage() {
  return (
    <>
      <ServiceDetail
        code="006"
        area="Datos"
        title="Datos"
        titleAccent="y monitoreo"
        intro="Convertimos precios, catálogos y sitios públicos en una fuente de datos que se actualiza sola. Revisamos la competencia, detectamos cambios y dejamos un tablero para decidir. Si el sitio de origen cambia, la mantención es parte del servicio."
        techs={["Python", "Playwright", "APIs", "PostgreSQL", "Metabase", "Power BI"]}
        features={[
          "Scraping de fuentes públicas",
          "Monitoreo diario de precios y stock",
          "Alertas cuando algo cambia",
          "Historial y exportación a CSV o base",
          "Tableros y reportes",
          "Mantención cuando el sitio cambia",
        ]}
        price="desde $150.000/mes"
        priceNote="+ IVA"
        timeLabel="Implementación"
        timeValue="1 a 3 semanas"
        ctaTitle="¿Qué dato te falta?"
        ctaText="Dinos la fuente y los campos que te importan. Revisamos si se puede, cómo se haría y qué mantención necesita."
        ctaButton="Solicitar propuesta"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Datos y monitoreo de precios",
            provider: { "@type": "Organization", name: "Innovatio-IT" },
            areaServed: { "@type": "Country", name: "Chile" },
            description:
              "Scraping, monitoreo de precios y stock, alertas y tableros para pymes y e-commerce.",
            offers: {
              "@type": "Offer",
              price: "150000",
              priceCurrency: "CLP",
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
    </>
  );
}
