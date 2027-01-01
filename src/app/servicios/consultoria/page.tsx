import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "Consultoría técnica",
  description: "Auditoría técnica, recomendación de stack y plan de migración. Desde $150.000 CLP por sesión.",
  keywords: "consultoría tecnológica Chile, auditoría técnica, arquitectura software, estrategia técnica",
  alternates: { canonical: "/servicios/consultoria" },
};

export default function ConsultoriaPage() {
  return (
    <>
      <ServiceDetail
        code="003"
        area="Consultoría"
        title="Consultoría"
        titleAccent="técnica"
        intro="Revisamos arquitectura, código y costos de infraestructura, y entregamos un informe con recomendaciones y estimaciones. Sirve para decidir antes de invertir en un desarrollo nuevo."
        techLabel="Especialidades"
        techs={["Arquitectura", "Revisión de código", "Estrategia técnica", "Revisión de stack", "Mentoría"]}
        features={[
          "Auditoría técnica completa",
          "Recomendación de stack",
          "Revisión de código",
          "Plan de migración",
          "Mentoría técnica",
          "Documentación de arquitectura",
        ]}
        price="desde $150.000"
        priceNote="+ IVA"
        timeLabel="Duración"
        timeValue="2 horas"
        ctaTitle="Agenda una sesión de diagnóstico."
        ctaText="Dos horas con una persona del equipo. Al terminar recibes las recomendaciones por escrito."
        ctaButton="Agendar sesión"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Consultoría Tecnológica",
          provider: { "@type": "Organization", name: "Innovatio-IT" },
          areaServed: { "@type": "Country", name: "Chile" },
          description: "Auditoría técnica, recomendación de stack y plan de migración.",
          offers: {
            "@type": "Offer",
            price: "150000",
            priceCurrency: "CLP",
            availability: "https://schema.org/InStock",
          },
        }),
      }} />
    </>
  );
}
