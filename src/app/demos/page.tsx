import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Demos",
  description:
    "Ejemplos de entregables de Innovatio-IT: auditoría web, monitoreo mensual, monitoreo de precios y diagnóstico de sistema. Datos simulados.",
  alternates: { canonical: "/demos" },
};

const demos = [
  {
    tag: "Auditoría web",
    title: "Tienda Austral",
    description:
      "Revisión pasiva, 12 hallazgos y un plan de 30 días. Un informe que se puede leer en cinco minutos y ejecutar en dos semanas.",
    meta: "64/100 · 12 hallazgos",
    href: "/demos/auditoria",
  },
  {
    tag: "Monitoreo mensual",
    title: "Clínica Los Robles",
    description:
      "Cuarta revisión: qué cambió, qué sigue abierto y qué hacer este mes. La página que se revisa en la reunión de dirección.",
    meta: "78/100 · +6 en el mes",
    href: "/demos/monitoreo",
  },
  {
    tag: "Monitoreo de precios",
    title: "Distribuidora Pacífico",
    description:
      "42 SKU, 6 tiendas y tres alertas. La tabla que se revisa el lunes para decidir qué precio mover y cuál no tocar.",
    meta: "42 SKU · 3 alertas",
    href: "/demos/precios",
  },
  {
    tag: "Diagnóstico de sistema",
    title: "Punto Factura",
    description:
      "Cinco riesgos, dos críticos y una hoja de ruta de 90 días para un SaaS de facturación que creció más rápido que su operación.",
    meta: "5 riesgos · 2 críticos",
    href: "/demos/diagnostico",
  },
];

export default function DemosPage() {
  return (
    <main className="pt-32 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
          Demos
        </p>
        <h1 className="display text-[clamp(2.6rem,7vw,5.4rem)] mt-4 max-w-[13ch]">
          Así se ve lo que entregamos.
        </h1>
        <p className="mt-6 text-[17px] leading-relaxed text-[var(--muted)] max-w-[62ch]">
          Cuatro ejemplos de formato: auditoría, monitoreo, precios y diagnóstico.
          Todos usan datos simulados y están marcados como demo. Un entregable real
          lleva evidencia del cliente y alcance por escrito.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-12">
          {demos.map((demo) => (
            <Link
              key={demo.href}
              href={demo.href}
              className="card card-hover p-7 flex flex-col min-h-[270px] group"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--accent)]">
                  {demo.tag}
                </span>
                <span className="font-mono text-[10px] text-[var(--muted)]">
                  {demo.meta}
                </span>
              </div>
              <h2 className="display text-[1.8rem] mt-5 mb-3">{demo.title}</h2>
              <p className="text-[14.5px] leading-relaxed text-[var(--muted)] flex-1">
                {demo.description}
              </p>
              <span className="mt-6 text-[13px] font-semibold text-[var(--accent)]">
                Ver ejemplo <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 border border-[var(--line)] bg-[var(--surface)] p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="max-w-[65ch]">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--accent)]">
              Sobre estos ejemplos
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
              Los nombres, cifras y hallazgos son ficticios. No usamos datos de
              clientes reales en estas páginas. Si quieres ver el formato aplicado a
              tu empresa, hacemos una primera conversación de 20 minutos.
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
