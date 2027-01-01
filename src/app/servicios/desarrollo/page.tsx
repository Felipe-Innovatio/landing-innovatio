import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "Desarrollo web y aplicaciones a medida",
  description: "Sitios web desde $690.000 CLP y aplicaciones a medida desde $8.000.000, con React, Next.js y Node.js. Sitios en 2 a 6 semanas; apps en 8 a 16.",
  keywords: "desarrollo web Chile, crear página web Santiago, aplicación web a medida, React Next.js desarrolladores",
  alternates: { canonical: "/servicios/desarrollo" },
};

export default function DesarrolloPage() {
  return (
    <>
      <ServiceDetail
        code="001"
        area="Desarrollo"
        title="Desarrollo"
        titleAccent="a medida"
        intro="Desarrollamos sitios web, aplicaciones y plataformas a medida. Un sitio se entrega en 2 a 6 semanas; una app o plataforma, en 8 a 16. Trabajamos con código propio y entregamos el repositorio, la documentación y los accesos al cliente."
        techs={["React", "Next.js", "Node.js", "React Native", "TypeScript", "TailwindCSS", "GraphQL"]}
        features={[
          "Arquitectura según el proyecto",
          "Diseño adaptado a móvil y escritorio",
          "SEO técnico integrado",
          "APIs REST y GraphQL",
          "Despliegue continuo (CI/CD)",
          "Tests automáticos",
        ]}
        price="desde $690.000"
        priceNote="+ IVA"
        timeLabel="Plazo de un sitio"
        timeValue="2 a 6 semanas"
        ctaTitle="Empecemos por el alcance."
        ctaText="Cuéntanos qué necesitas construir y te enviamos una propuesta escrita con plazos y precio."
        ctaButton="Iniciar proyecto"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Desarrollo Web y Aplicaciones",
          provider: { "@type": "Organization", name: "Innovatio-IT" },
          areaServed: { "@type": "Country", name: "Chile" },
          description: "Desarrollo de sitios web, aplicaciones y plataformas a medida.",
          offers: {
            "@type": "Offer",
            price: "690000",
            priceCurrency: "CLP",
            availability: "https://schema.org/InStock",
          },
        }),
      }} />
    </>
  );
}
