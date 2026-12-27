import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "Inteligencia artificial para empresas",
  description: "Integración de modelos de lenguaje, búsqueda sobre datos propios y automatización de procesos. Medimos el resultado antes de ampliar el alcance.",
  keywords: "inteligencia artificial Chile, IA empresas, LLMs, RAG, automatización, machine learning",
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
        intro="Integramos modelos de lenguaje en procesos concretos: atención de consultas, clasificación de documentos, generación de borradores y búsqueda sobre datos propios. Medimos el resultado antes de ampliar el alcance."
        techs={["OpenAI", "Anthropic", "LangChain", "Pinecone", "Python", "TensorFlow"]}
        features={[
          "Integración de modelos de lenguaje",
          "Búsqueda sobre documentos propios (RAG)",
          "Automatización de tareas",
          "Modelos de ML a medida",
          "Reglas y uso responsable de IA",
          "Capacitación del equipo",
        ]}
        price="A cotizar"
        priceNote=""
        timeLabel="Modalidad"
        timeValue="Según alcance"
        ctaTitle="Cuéntanos el proceso."
        ctaText="Vemos juntos el proceso que quieres resolver, definimos cómo medir el resultado y cotizamos."
        ctaButton="Solicitar propuesta"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Inteligencia Artificial para Empresas",
          provider: { "@type": "Organization", name: "Innovatio-IT" },
          areaServed: { "@type": "Country", name: "Chile" },
          description: "Integración de LLMs, sistemas RAG, automatización con IA y ML a medida.",
        }),
      }} />
    </>
  );
}
