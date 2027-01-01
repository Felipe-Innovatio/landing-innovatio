"use client";

import { useState } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface PriceTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlight?: boolean;
}

interface ServicePricing {
  id: string;
  label: string;
  tiers: PriceTier[];
}

const services: ServicePricing[] = [
  {
    id: "diagnostico",
    label: "Diagnóstico",
    tiers: [
      {
        name: "Sistema",
        price: "$500.000",
        description: "Diagnóstico de sistema en 5 días",
        features: [
          "Informe técnico con archivo y línea",
          "Resumen ejecutivo de 2 páginas",
          "Plan de 90 días",
          "Reunión de 45 minutos",
          "Se descuenta del proyecto",
        ],
        highlight: true,
      },
      {
        name: "Seguridad web",
        price: "desde $300.000",
        description: "Auditoría pasiva y plan de corrección",
        features: [
          "Cabeceras, cookies y formularios",
          "Privacidad y rastreadores",
          "Informe priorizado por riesgo",
          "Entrega en 2 a 5 días hábiles",
        ],
      },
      {
        name: "SEO técnico",
        price: "desde $150.000",
        description: "Rastreo, indexación y plan",
        features: [
          "Cruce con Search Console",
          "Core Web Vitals",
          "Canónicos y datos estructurados",
          "Plan de acción priorizado",
        ],
      },
    ],
  },
  {
    id: "desarrollo",
    label: "Desarrollo",
    tiers: [
      {
        name: "Starter",
        price: "desde $690.000",
        description: "Landing page profesional",
        features: [
          "Diseño a medida",
          "Adaptado a móvil y escritorio",
          "SEO técnico básico",
          "Formulario de contacto",
          "Entrega en 2 a 3 semanas",
        ],
      },
      {
        name: "Business",
        price: "desde $1.800.000",
        description: "Sitio corporativo completo",
        features: [
          "Múltiples páginas y secciones",
          "Gestor de contenidos (CMS)",
          "Blog y SEO avanzado",
          "Integraciones (analítica, CRM)",
          "Entrega en 4 a 6 semanas",
          "1 mes de soporte incluido",
        ],
        highlight: true,
      },
      {
        name: "App o plataforma",
        price: "desde $8.000.000",
        description: "App web / software a medida",
        features: [
          "Aplicación web completa",
          "Autenticación y roles de usuario",
          "Base de datos y API propia",
          "Panel de administración",
          "Integraciones con APIs y ERP",
          "MVP en 8 a 16 semanas",
        ],
      },
    ],
  },
  {
    id: "hosting",
    label: "Hosting",
    tiers: [
      {
        name: "Básico",
        price: "desde $150.000",
        period: "/mes",
        description: "Gestión básica cloud",
        features: [
          "Despliegue y configuración inicial",
          "Dominio y certificado SSL incluidos",
          "Monitoreo de disponibilidad",
          "Respaldos semanales",
          "Soporte por correo",
        ],
      },
      {
        name: "Profesional",
        price: "desde $300.000",
        period: "/mes",
        description: "Infraestructura gestionada",
        features: [
          "AWS o Google Cloud administrado",
          "CI/CD automatizado",
          "Respaldos diarios",
          "Alertas cuando algo falla",
          "Escalado automático",
          "Soporte prioritario",
        ],
        highlight: true,
      },
      {
        name: "Enterprise",
        price: "desde $700.000",
        period: "/mes",
        description: "Alta disponibilidad",
        features: [
          "Arquitectura multi-región",
          "Recuperación ante desastres",
          "Disponibilidad objetivo 99,9%",
          "Seguridad gestionada",
          "Informes mensuales",
          "SLA de respuesta por escrito",
        ],
      },
    ],
  },
  {
    id: "consultoria",
    label: "Consultoría",
    tiers: [
      {
        name: "Sesión",
        price: "desde $150.000",
        description: "Diagnóstico inicial",
        features: [
          "2 horas con una persona del equipo",
          "Revisión de la situación actual",
          "Recomendaciones por escrito",
          "Plan preliminar",
          "Sin contrato de continuidad",
        ],
      },
      {
        name: "Proyecto",
        price: "desde $500.000",
        description: "Consultoría por proyecto",
        features: [
          "Auditoría técnica completa",
          "Definición de arquitectura",
          "Selección de stack tecnológico",
          "Revisión de código",
          "Informe ejecutivo",
          "Presentación al equipo",
        ],
        highlight: true,
      },
      {
        name: "Retainer",
        price: "desde $500.000",
        period: "/mes",
        description: "Acompañamiento continuo",
        features: [
          "Reuniones periódicas incluidas",
          "Revisión de decisiones técnicas",
          "Acceso directo a ingenieros",
          "Respuesta prioritaria",
          "Seguimiento técnico continuo",
          "Informes de avance mensuales",
        ],
      },
    ],
  },
  {
    id: "ciberseguridad",
    label: "Ciberseguridad",
    tiers: [
      {
        name: "Auditoría web",
        price: "desde $300.000",
        description: "Revisión pasiva y plan de corrección",
        features: [
          "Cabeceras, cookies y formularios",
          "Privacidad y rastreadores",
          "Dependencias y plataforma",
          "Informe priorizado por riesgo",
          "Entrega en 2 a 5 días hábiles",
        ],
      },
      {
        name: "Monitoreo",
        price: "desde $99.000",
        period: "/mes",
        description: "Seguridad y privacidad continua",
        features: [
          "Escaneo semanal",
          "Línea base y diff de cambios",
          "Alertas de certificado y cabeceras",
          "Informe mensual",
          "Revisión de rastreadores y formularios",
        ],
        highlight: true,
      },
      {
        name: "Pentest",
        price: "desde $900.000",
        description: "Prueba de penetración con alcance",
        features: [
          "Prueba manual y automatizada",
          "Metodología OWASP / MITRE",
          "Informe técnico y ejecutivo",
          "Plan de corrección",
          "Autorización escrita previa",
        ],
      },
    ],
  },
  {
    id: "ia",
    label: "IA",
    tiers: [
      {
        name: "Estrategia",
        price: "desde $300.000",
        description: "Diagnóstico de procesos",
        features: [
          "Diagnóstico de procesos",
          "Plan de implementación",
          "Mejoras que se pueden implementar primero",
          "Evaluación de herramientas",
          "Taller con el equipo",
        ],
      },
      {
        name: "Implementación",
        price: "desde $1.500.000",
        description: "Automatización o asistente con IA",
        features: [
          "Asistente o chatbot con IA",
          "Integración con tus sistemas",
          "Búsqueda sobre tus documentos (RAG)",
          "Panel de administración",
          "Infraestructura incluida",
          "Soporte posterior al lanzamiento",
        ],
        highlight: true,
      },
      {
        name: "Agente WhatsApp",
        price: "desde $1.500.000",
        period: " + $300.000/mes",
        description: "Atención y cotización por WhatsApp",
        features: [
          "API oficial de WhatsApp",
          "Catálogo y cotización con PDF",
          "Derivación a ejecutivo",
          "Panel de conversaciones",
          "Monitoreo y ajustes mensuales",
        ],
      },
    ],
  },
  {
    id: "datos",
    label: "Datos",
    tiers: [
      {
        name: "Monitoreo",
        price: "desde $150.000",
        period: "/mes",
        description: "Precios y stock de competencia",
        features: [
          "Scraping de fuentes públicas",
          "Alertas de cambio",
          "Historial y exportación",
          "Mantención cuando el sitio cambia",
        ],
        highlight: true,
      },
      {
        name: "Scraping",
        price: "desde $300.000",
        description: "Dataset o API a medida",
        features: [
          "Extracción y limpieza",
          "Deduplicación",
          "Entrega en CSV, base o API",
          "Documentación",
        ],
      },
      {
        name: "Dashboard",
        price: "desde $400.000",
        description: "Tablero para decidir",
        features: [
          "Modelo de datos",
          "KPIs y visualizaciones",
          "Actualización automática",
          "Capacitación",
        ],
      },
    ],
  },
  {
    id: "ecommerce",
    label: "E-commerce",
    tiers: [
      {
        name: "Tienda",
        price: "desde $400.000",
        description: "Shopify o WooCommerce",
        features: [
          "Tema y catálogo",
          "Pagos y envíos",
          "Analítica",
          "Capacitación básica",
        ],
      },
      {
        name: "Sincronización ML",
        price: "desde $500.000",
        period: " + $100.000/mes",
        description: "Mercado Libre ↔ Shopify",
        features: [
          "Productos, precios y stock",
          "Pedidos y conciliación",
          "Reintentos y panel de errores",
          "Pruebas de punta a punta",
        ],
        highlight: true,
      },
      {
        name: "Auditoría de tienda",
        price: "desde $150.000",
        description: "Velocidad, checkout y SEO",
        features: [
          "20 a 40 checks",
          "Pasarela y checkout",
          "SEO técnico",
          "Plan de corrección",
        ],
      },
    ],
  },
  {
    id: "seo",
    label: "SEO",
    tiers: [
      {
        name: "Auditoría",
        price: "desde $150.000",
        description: "Sitios de 1 a 50 URLs",
        features: [
          "Rastreo e indexación",
          "Search Console",
          "Core Web Vitals",
          "Plan priorizado",
        ],
        highlight: true,
      },
      {
        name: "Implementación",
        price: "desde $200.000",
        description: "Correcciones priorizadas",
        features: [
          "Canónicos y redirecciones",
          "Datos estructurados",
          "Contenido y arquitectura",
          "Verificación posterior",
        ],
      },
      {
        name: "Acompañamiento",
        price: "desde $119.000",
        period: "/mes",
        description: "SEO mensual",
        features: [
          "Revisión de cambios",
          "Prioridades del mes",
          "Informe",
          "Sin permanencia",
        ],
      },
    ],
  },
  {
    id: "mantenimiento",
    label: "Mantención",
    tiers: [
      {
        name: "Esencial",
        price: "desde $60.000",
        period: "/mes",
        description: "Sitio informativo",
        features: [
          "Actualizaciones en staging",
          "Respaldo externo",
          "Monitoreo de disponibilidad",
          "1 hora de cambios",
        ],
      },
      {
        name: "Corporativo",
        price: "desde $150.000",
        period: "/mes",
        description: "Sitio con contenido y campañas",
        features: [
          "Todo lo anterior",
          "2 horas de cambios",
          "Respuesta 1 día hábil",
          "Informe mensual",
        ],
        highlight: true,
      },
      {
        name: "Crítico",
        price: "desde $300.000",
        period: "/mes",
        description: "WooCommerce o sistema crítico",
        features: [
          "4 horas de cambios",
          "Respuesta 4 horas hábiles",
          "Monitoreo de checkout",
          "Staging permanente",
        ],
      },
    ],
  },
  {
    id: "contenido",
    label: "Contenido",
    tiers: [
      {
        name: "Pack 5",
        price: "desde $39.000",
        description: "5 productos con IA",
        features: [
          "3 a 5 imágenes por producto",
          "Fondo y lifestyle",
          "Parte de foto real",
          "Uso comercial",
        ],
      },
      {
        name: "Pack 10",
        price: "desde $79.000",
        description: "10 productos con IA",
        features: [
          "3 a 5 imágenes por producto",
          "Fondo y lifestyle",
          "Selección y corrección",
          "Entrega en 3 a 5 días",
        ],
        highlight: true,
      },
      {
        name: "Video",
        price: "desde $150.000",
        description: "Video corto de producto",
        features: [
          "Vertical 10 a 20 s",
          "Guion y edición",
          "Música y texto",
          "Entrega en 5 a 10 días",
        ],
      },
    ],
  },
];

export default function Pricing({ title = "Precios" }: { title?: string }) {
  const [active, setActive] = useState("diagnostico");
  const current = services.find((s) => s.id === active) ?? services[0];

  return (
    <section id="precios" className="py-24 md:py-32" style={{ background: "var(--surface-2)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-12">
            <h2
              className="display font-bold"
              style={{ fontSize: "clamp(32px, 4.5vw, 56px)", color: "var(--foreground)" }}
            >
              {title}
            </h2>
            <p className="text-[15px] max-w-sm" style={{ color: "var(--muted)" }}>
              Valores de referencia en pesos chilenos, sin IVA. El precio final
              depende del alcance y queda por escrito en la propuesta.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="flex gap-2 mb-10 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible" role="tablist" aria-label="Seleccionar servicio">
            {services.map((s) => {
              const isActive = active === s.id;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(s.id)}
                  className="shrink-0 whitespace-nowrap text-[14px] font-semibold px-5 py-2.5 rounded-full transition-all duration-200"
                  style={{
                    background: isActive ? "var(--foreground)" : "var(--surface)",
                    color: isActive ? "var(--background)" : "var(--muted)",
                    border: "1px solid " + (isActive ? "var(--foreground)" : "var(--line)"),
                    cursor: "pointer",
                  }}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-5">
          {current.tiers.map((tier, i) => (
            <ScrollReveal key={current.id + "-" + tier.name} delay={i * 80}>
              <div
                className="card card-hover relative flex flex-col p-7 h-full"
                style={tier.highlight ? { border: "2px solid var(--accent)" } : undefined}
              >
                {tier.highlight && (
                  <span
                    className="absolute -top-3.5 left-6 text-[12px] font-bold px-3 py-1 rounded-full"
                    style={{ background: "var(--accent)", color: "var(--on-accent)" }}
                  >
                    Recomendado
                  </span>
                )}

                <h3 className="display text-2xl font-bold" style={{ color: "var(--foreground)" }}>
                  {tier.name}
                </h3>
                <p className="text-[14px] mt-1 mb-5" style={{ color: "var(--muted)" }}>
                  {tier.description}
                </p>

                <p className="mb-6">
                  <span className="display text-[26px] font-bold" style={{ color: "var(--foreground)" }}>
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className="text-sm ml-0.5" style={{ color: "var(--muted)" }}>
                      {tier.period}
                    </span>
                  )}
                  {tier.price !== "A cotizar" && (
                    <span className="text-[12px] ml-2" style={{ color: "var(--muted)" }}>
                      + IVA
                    </span>
                  )}
                </p>

                <ul className="flex flex-col gap-2.5 flex-1 mb-8 pt-5" style={{ borderTop: "1px solid var(--line)" }}>
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[14.5px]" style={{ color: "#33312B" }}>
                      <svg
                        className="shrink-0 mt-[3px]"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contacto"
                  className={tier.highlight ? "pill w-full" : "pill-ghost w-full"}
                >
                  {tier.price === "A cotizar"
                    ? `Cotizar ${tier.name}`
                    : `Elegir ${tier.name}`}
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={160}>
          <p className="mt-10 text-[14px] leading-relaxed max-w-2xl" style={{ color: "var(--muted)" }}>
            Incluye repositorio del cliente, documentación y traspaso de accesos.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
