import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "Auditoría SEO técnica",
  description:
    "Rastreo, indexación, Core Web Vitals, datos estructurados y plan de acción priorizado. Desde $150.000 + IVA.",
  keywords: "auditoría SEO Chile, SEO técnico, Core Web Vitals, Search Console, datos estructurados",
  alternates: { canonical: "/servicios/seo" },
};

export default function SeoPage() {
  return (
    <>
      <ServiceDetail
        code="008"
        area="SEO"
        title="SEO"
        titleAccent="técnico"
        intro="Revisamos lo que impide que Google te muestre: rastreo, indexación, velocidad, canónicos, datos estructurados y contenido. Entregamos un plan priorizado por impacto, hecho por una persona y no por un PDF automático."
        techLabel="Qué usamos"
        techs={["Search Console", "Screaming Frog", "Core Web Vitals", "JSON-LD", "Next.js", "WordPress"]}
        features={[
          "Auditoría de rastreo e indexación",
          "Cruce con Search Console",
          "Core Web Vitals y móvil",
          "Canibalización y arquitectura",
          "Datos estructurados y llms.txt",
          "Plan de acción priorizado",
        ]}
        price="desde $150.000"
        priceNote="+ IVA"
        timeLabel="Plazo"
        timeValue="5 a 10 días hábiles"
        ctaTitle="Deja de perder búsquedas."
        ctaText="Cuéntanos tu dominio y qué vendes. Revisamos los datos públicos y te decimos qué falta antes de cobrar."
        ctaButton="Solicitar auditoría"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Auditoría SEO técnica",
            provider: { "@type": "Organization", name: "Innovatio-IT" },
            areaServed: { "@type": "Country", name: "Chile" },
            description: "Auditoría SEO técnica con rastreo, Core Web Vitals y plan priorizado.",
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
