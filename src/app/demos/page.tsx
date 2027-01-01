import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Demos",
  description:
    "Ejemplos reales de entregables de Innovatio-IT: auditoría web, monitoreo mensual, monitoreo de precios y diagnóstico de sistema. Sin clientes inventados.",
  alternates: { canonical: "/demos" },
};

const demos = [
  {
    tag: "Auditoría web",
    title: "Auditoría de example.com",
    description:
      "10 hallazgos, ninguno crítico. Cabeceras, metadatos y accesibilidad de un dominio público de pruebas.",
    meta: "65/100 · 10 hallazgos",
    href: "/demos/auditoria",
  },
  {
    tag: "Monitoreo mensual",
    title: "Línea base de example.com",
    description:
      "Primera lectura de un sitio público: qué se revisa, qué queda abierto y qué se compara el próximo mes.",
    meta: "Revisión 1 · 10 abiertos",
    href: "/demos/monitoreo",
  },
  {
    tag: "Monitoreo de precios",
    title: "Cafeteras superautomáticas",
    description:
      "42 modelos, 152 ofertas y 8 canales de retail chileno. Precios públicos capturados el 30 de diciembre de 2026.",
    meta: "42 modelos · 8 canales",
    href: "/demos/precios",
  },
  {
    tag: "Diagnóstico de sistema",
    title: "Pipeline de monitoreo de precios",
    description:
      "Un sistema propio que produce buenos informes, pero corre a mano y no guarda historial. Cinco riesgos y un plan de 90 días.",
    meta: "5 riesgos · 2 críticos",
    href: "/demos/diagnostico",
  },
];

export default function DemosPage() {
  return (
    <main className="pt-32 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <h1 className="display text-[clamp(2.6rem,7vw,5.4rem)] max-w-[13ch]">
          Mira un entregable.
        </h1>
        <p className="mt-6 text-[17px] leading-relaxed text-[var(--muted)] max-w-[62ch]">
          Cuatro ejemplos reales: una auditoría sobre un dominio público, la línea
          base de ese monitoreo, precios públicos de una categoría y el diagnóstico
          de un sistema propio. Sin clientes inventados.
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
                Ver ejemplo <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 border border-[var(--line)] bg-[var(--surface)] p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="max-w-[65ch]">
            <p className="text-[14px] font-semibold text-[var(--accent)]">
              Sobre estos ejemplos
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
              Los datos son públicos o de un sistema propio y están fechados. No
              usamos nombres, logos ni datos de clientes. Si quieres ver el formato
              con tu empresa, hacemos una primera conversación de 20 minutos.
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
