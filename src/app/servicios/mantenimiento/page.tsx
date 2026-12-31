import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "Mantención web con respaldo y monitoreo",
  description:
    "Actualizaciones en staging, respaldo externo, monitoreo y cambios menores. Planes desde $60.000/mes + IVA.",
  keywords: "mantención web Chile, soporte web, respaldo, WordPress, WooCommerce, SLA",
  alternates: { canonical: "/servicios/mantenimiento" },
};

export default function MantenimientoPage() {
  return (
    <>
      <ServiceDetail
        code="009"
        area="Mantenimiento"
        title="Mantención"
        titleAccent="web"
        intro="Actualizaciones probadas en staging, respaldos fuera del hosting, monitoreo y cambios menores. Sin que un plug-in roto te tumbe el sitio un lunes. Planes con horas incluidas y tiempo de respuesta comprometido."
        techs={["WordPress", "WooCommerce", "Next.js", "Cloudflare", "Uptime", "Backups"]}
        features={[
          "Actualizaciones en staging",
          "Respaldo diario fuera del hosting",
          "Monitoreo de disponibilidad",
          "Horas de cambios incluidas",
          "Informe mensual",
          "SLA de respuesta",
        ]}
        price="desde $60.000/mes"
        priceNote="+ IVA"
        timeLabel="Modalidad"
        timeValue="Mensual"
        ctaTitle="Tu sitio, sin sorpresas."
        ctaText="Revisamos el estado del sitio y te proponemos el plan que corresponde, sin vender horas que no vas a usar."
        ctaButton="Pedir revisión"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Mantención web",
            provider: { "@type": "Organization", name: "Innovatio-IT" },
            areaServed: { "@type": "Country", name: "Chile" },
            description: "Mantención web con staging, respaldos, monitoreo y SLA.",
            offers: {
              "@type": "Offer",
              price: "60000",
              priceCurrency: "CLP",
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
    </>
  );
}
