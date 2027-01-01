import { Metadata } from "next";
import ServiceDetail from "@/components/sections/ServiceDetail";

export const metadata: Metadata = {
  title: "E-commerce y sincronización Mercado Libre",
  description:
    "Tienda Shopify o WooCommerce, catálogo, pagos y sincronización de productos, precios y stock con Mercado Libre. Desde $400.000 + IVA.",
  keywords:
    "tienda online Chile, Shopify Chile, WooCommerce, sincronización Mercado Libre, e-commerce",
  alternates: { canonical: "/servicios/ecommerce" },
};

export default function EcommercePage() {
  return (
    <>
      <ServiceDetail
        code="007"
        area="E-commerce"
        title="Tienda"
        titleAccent="conectada"
        intro="Armamos o conectamos tu tienda: Shopify, WooCommerce, Mercado Libre y catálogo. Sincronizamos productos, precios y stock para que no vendas lo que no tienes. Probamos un pedido completo antes de publicar."
        techs={["Shopify", "WooCommerce", "Mercado Libre", "Webpay", "Mercado Pago", "API"]}
        features={[
          "Implementación Shopify o WooCommerce",
          "Catálogo, variantes y categorías",
          "Pagos, envíos y correos",
          "Sincronización con Mercado Libre",
          "Prueba de pedido y conciliación",
          "Capacitación y traspaso",
        ]}
        price="desde $400.000"
        priceNote="+ IVA"
        timeLabel="Plazo"
        timeValue="2 a 6 semanas"
        ctaTitle="¿Cuántos productos vendes y en qué canales?"
        ctaText="Cuéntanos cuántos productos tienes y dónde vendes hoy. Te decimos qué conviene conectar primero."
        ctaButton="Solicitar propuesta"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "E-commerce y sincronización Mercado Libre",
            provider: { "@type": "Organization", name: "Innovatio-IT" },
            areaServed: { "@type": "Country", name: "Chile" },
            description:
              "Tienda Shopify o WooCommerce, catálogo, pagos y sincronización con Mercado Libre.",
            offers: {
              "@type": "Offer",
              price: "400000",
              priceCurrency: "CLP",
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
    </>
  );
}
