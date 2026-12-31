import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "Diagnóstico de sistema en 5 días",
  description:
    "Revisamos código, dependencias, accesos, infraestructura y costos. Informe técnico con evidencia, resumen ejecutivo y plan de 90 días. $500.000 + IVA.",
  keywords:
    "diagnóstico de sistema, auditoría técnica Chile, revisión de código, deuda técnica, costos cloud",
  alternates: { canonical: "/servicios/diagnostico" },
};

export default function DiagnosticoPage() {
  return (
    <>
      <ServiceDetail
        code="000"
        area="Diagnóstico"
        title="Diagnóstico"
        titleAccent="de sistema"
        intro="Revisamos tu sistema en cinco días: código, dependencias, accesos, infraestructura y costos. Entregamos un informe técnico con evidencia, un resumen ejecutivo y una reunión con quien decide. Si después contratas el proyecto, el diagnóstico se descuenta."
        techLabel="Qué revisamos"
        techs={[
          "Repositorios",
          "Dependencias",
          "Secretos",
          "CI/CD",
          "Nube",
          "Costos",
        ]}
        features={[
          "Informe técnico con archivo y línea",
          "Resumen ejecutivo de dos páginas",
          "Plan de 90 días con tres frentes",
          "Reunión de 45 minutos con quien decide",
          "Revisión de seguridad y costos de nube",
          "Se descuenta del proyecto si sigues",
        ]}
        price="$500.000"
        priceNote="+ IVA"
        timeLabel="Plazo"
        timeValue="5 días hábiles"
        ctaTitle="Empieza por saber qué pasa."
        ctaText="Cuéntanos qué sistema es y qué decisión tienes que tomar. Si no hay una decisión, te lo decimos en la primera llamada."
        ctaButton="Solicitar diagnóstico"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Diagnóstico de sistema",
            provider: { "@type": "Organization", name: "Innovatio-IT" },
            areaServed: { "@type": "Country", name: "Chile" },
            description:
              "Diagnóstico técnico de cinco días: código, dependencias, accesos, infraestructura y costos.",
            offers: {
              "@type": "Offer",
              price: "500000",
              priceCurrency: "CLP",
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
    </>
  );
}
