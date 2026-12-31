import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "Automatización e inteligencia artificial para empresas",
  description:
    "Agentes de WhatsApp, chatbots con RAG, automatización de procesos e IA local para datos sensibles. Desde $300.000 + IVA.",
  keywords:
    "inteligencia artificial Chile, IA empresas, LLMs, RAG, automatización, agente WhatsApp, IA local",
  alternates: { canonical: "/servicios/ia" },
};

export default function IaPage() {
  return (
    <>
      <ServiceDetail
        code="005"
        area="Inteligencia Artificial"
        title="Automatización"
        titleAccent="con IA"
        intro="Integramos modelos de lenguaje y agentes en procesos concretos: atención por WhatsApp, búsqueda sobre documentos propios, clasificación, generación de borradores y automatización. También corremos modelos en la máquina del cliente cuando el dato no puede salir. Medimos el resultado antes de ampliar el alcance."
        techs={["OpenAI", "Anthropic", "Qwen", "Ollama", "WhatsApp Business", "Python", "n8n"]}
        features={[
          "Agente de WhatsApp con catálogo",
          "Búsqueda sobre documentos propios (RAG)",
          "Automatización de tareas y flujos",
          "IA local para datos sensibles",
          "OCR y extracción de documentos",
          "Capacitación del equipo",
        ]}
        price="desde $300.000"
        priceNote="+ IVA"
        timeLabel="Plazo"
        timeValue="2 a 8 semanas"
        ctaTitle="Cuéntanos el proceso."
        ctaText="Vemos juntos el proceso que quieres resolver, definimos cómo medir el resultado y cotizamos."
        ctaButton="Solicitar propuesta"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Automatización e inteligencia artificial",
            provider: { "@type": "Organization", name: "Innovatio-IT" },
            areaServed: { "@type": "Country", name: "Chile" },
            description:
              "Agentes de WhatsApp, RAG, automatización de procesos e IA local para empresas.",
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
