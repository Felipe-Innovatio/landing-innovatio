import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Plantillas de entregables",
  description:
    "Plantillas de entregables de Innovatio-IT: auditoría web, monitoreo mensual, monitoreo de precios y diagnóstico de sistema. Sin datos de clientes.",
  alternates: { canonical: "/demos" },
};

const demos = [
  {
    tag: "Auditoría web",
    title: "Informe de auditoría",
    description:
      "Alcance, hallazgos con evidencia, prioridad y plan. El formato que se entrega después de una revisión pasiva.",
    meta: "Formato · 5 secciones",
    href: "/demos/auditoria",
  },
  {
    tag: "Monitoreo mensual",
    title: "Informe mensual",
    description:
      "Qué cambió desde la revisión anterior, qué sigue abierto y qué conviene hacer este mes.",
    meta: "Formato · revisión mensual",
    href: "/demos/monitoreo",
  },
  {
    tag: "Monitoreo de precios",
    title: "Tablero de precios",
    description:
      "Precio propio contra el mercado, por producto y por tienda, con alertas cuando un precio se sale de rango.",
    meta: "Formato · tabla y alertas",
    href: "/demos/precios",
  },
  {
    tag: "Diagnóstico de sistema",
    title: "Diagnóstico",
    description:
      "Riesgos, dependencias y un plan de trabajo para un sistema que ya está en operación.",
    meta: "Formato · plan de 90 días",
    href: "/demos/diagnostico",
  },
];

export default function DemosPage() {
  return (
    <main className="pt-32 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <h1 className="display text-[clamp(2.6rem,7vw,5.4rem)] max-w-[13ch]">
          Plantillas de entregables.
        </h1>
        <p className="mt-6 text-[17px] leading-relaxed text-[var(--muted)] max-w-[62ch]">
          Cuatro formatos de entrega: auditoría, monitoreo, precios y diagnóstico.
          Los campos entre corchetes se completan con datos del cliente. No hay
          clientes, cifras ni hallazgos inventados.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-12">
          {demos.map((demo) => (
            <Link
              key={demo.href}
              href={demo.href}
              className="card card-hover p-7 flex flex-col min-h-[270px] group"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-[13px] font-semibold text-[var(--accent)]">
                  {demo.tag}
                </span>
                <span className="text-[12px] text-[var(--muted)]">
                  {demo.meta}
                </span>
              </div>
              <h2 className="display text-[1.8rem] mt-5 mb-3">{demo.title}</h2>
              <p className="text-[14.5px] leading-relaxed text-[var(--muted)] flex-1">
                {demo.description}
              </p>
              <span className="mt-6 text-[13px] font-semibold text-[var(--accent)]">
                Ver plantilla <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 border border-[var(--line)] bg-[var(--surface)] p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="max-w-[65ch]">
            <p className="text-[14px] font-semibold text-[var(--accent)]">
              Sobre estas plantillas
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
              Son formatos, no informes terminados. Si quieres ver el mismo formato
              con los datos de tu empresa, hacemos una primera conversación de 20
              minutos.
            </p>
          </div>
          <Link href="/contacto" className="pill whitespace-nowrap">
            Conversemos
          </Link>
        </div>
      </section>
    </main>
  );
}
