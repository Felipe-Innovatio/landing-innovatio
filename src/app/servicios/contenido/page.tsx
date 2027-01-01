import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "Fotos y video de producto con IA",
  description:
    "Fotos de producto, lifestyle y video corto a partir de tus fotos reales. Paquetes desde $39.000 + IVA.",
  keywords: "fotografía de producto con IA Chile, fotos e-commerce, video producto, ComfyUI",
  alternates: { canonical: "/servicios/contenido" },
};

export default function ContenidoPage() {
  return (
    <>
      <ServiceDetail
        code="010"
        area="Contenido"
        title="Fotos y video"
        titleAccent="con IA"
        intro="Fotos de producto, lifestyle y video corto para tu tienda, sin estudio ni logística. Partimos de tus fotos reales para no inventar el producto: la imagen representa lo que vendes."
        techs={["ComfyUI", "Qwen-Image", "TRELLIS", "FFmpeg", "Blender"]}
        features={[
          "Foto principal y lifestyle",
          "Fondo, detalle y contexto",
          "Video corto vertical",
          "Corrección de color",
          "Paquetes de 5 a 10 productos",
          "Uso comercial incluido",
        ]}
        price="desde $39.000"
        priceNote="+ IVA"
        timeLabel="Entrega"
        timeValue="2 a 5 días"
        ctaTitle="Mándanos una foto y te mostramos el resultado."
        ctaText="Mándanos una foto real de un producto y te mostramos un antes/después antes de que decidas."
        ctaButton="Probar con un producto"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Fotos y video de producto con IA",
            provider: { "@type": "Organization", name: "Innovatio-IT" },
            areaServed: { "@type": "Country", name: "Chile" },
            description: "Fotos y video de producto con IA a partir de fotos reales.",
            offers: {
              "@type": "Offer",
              price: "39000",
              priceCurrency: "CLP",
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
    </>
  );
}
