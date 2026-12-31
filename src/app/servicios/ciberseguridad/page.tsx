import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "Ciberseguridad para empresas",
  description:
    "Auditoría web, hardening, pentest con alcance y monitoreo mensual de seguridad y privacidad. Informe técnico, ejecutivo y plan de corrección.",
  keywords:
    "ciberseguridad Chile, auditoría seguridad web, hardening, pentest, monitoreo seguridad pyme",
  alternates: { canonical: "/servicios/ciberseguridad" },
};

export default function CiberseguridadPage() {
  return (
    <>
      <ServiceDetail
        code="004"
        area="Ciberseguridad"
        title="Seguridad"
        titleAccent="informática"
        intro="Revisamos configuraciones, dependencias y accesos, y probamos los sistemas con la misma metodología que usaría un atacante. Entregamos informe técnico, informe ejecutivo y plan de corrección. Después de la auditoría, el monitoreo mensual mantiene el sitio bajo observación."
        techLabel="Especialidades"
        techs={["Auditoría web", "Hardening", "Pentest", "Monitoreo", "OWASP", "Ley 21.663"]}
        features={[
          "Auditoría web pasiva",
          "Hardening de servidores",
          "Pentest con alcance autorizado",
          "Monitoreo mensual de cambios",
          "Revisión de dependencias",
          "Capacitación del equipo",
        ]}
        price="desde $300.000"
        priceNote="+ IVA"
        timeLabel="Plazo"
        timeValue="2 a 10 días"
        ctaTitle="Solicita una revisión."
        ctaText="Conversamos sobre el estado de tus sistemas y definimos el alcance de la revisión."
        ctaButton="Solicitar auditoría"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Ciberseguridad Empresarial",
            provider: { "@type": "Organization", name: "Innovatio-IT" },
            areaServed: { "@type": "Country", name: "Chile" },
            description:
              "Auditoría web, hardening, pentest con alcance y monitoreo mensual de seguridad.",
            offers: {
              "@type": "Offer",
              price: "300000",
              priceCurrency: "CLP",
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
    </>
  );
}
