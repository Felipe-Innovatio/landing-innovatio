import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Informes de ejemplo",
  description:
    "Cuatro entregables de Innovatio hechos con datos reales: auditoría web, monitoreo mensual, precios de cafeteras y diagnóstico de sistema.",
  alternates: { canonical: "/demos" },
};

const demos = [
  {
    title: "Auditoría de superficie web",
    subject: "example.com, 1 de enero de 2027",
    description:
      "Revisión pasiva de la portada: cabeceras HTTP, metadatos, diez hallazgos priorizados y plan de corrección.",
    href: "/demos/auditoria",
    preview: "/demos/previews/auditoria.png",
  },
  {
    title: "Monitoreo mensual",
    subject: "example.com, 1 de enero de 2027",
    description:
      "Primera medición del sitio: índice orientativo, hallazgos abiertos y comparación programada para febrero.",
    href: "/demos/monitoreo",
    preview: "/demos/previews/monitoreo.png",
  },
  {
    title: "Cafeteras superautomáticas en Chile",
    subject: "Nota de mercado, 30 de diciembre de 2026",
    description:
      "42 modelos, 152 ofertas y 8 canales. Rangos de precio, dispersión entre tiendas y casos de hasta 50% de diferencia.",
    href: "/demos/precios",
    preview: "/demos/previews/precios.png",
  },
  {
    title: "Pipeline de monitoreo de precios",
    subject: "Diagnóstico de sistema, 1 de enero de 2027",
    description:
      "Estado del pipeline, cinco riesgos priorizados y un plan de 90 días para incorporar historial y ejecución programada.",
    href: "/demos/diagnostico",
    preview: "/demos/previews/diagnostico.png",
  },
];

export default function DemosPage() {
  return (
    <main className="pb-24">
      <div className="h-20" />
      <section className="bg-[var(--accent)] text-white py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1.25fr_.75fr] gap-12 items-end">
          <div>
            <h1 className="display font-extrabold text-[clamp(2.9rem,7vw,6rem)] max-w-[13ch]">
              Informes de ejemplo
            </h1>
            <p className="mt-7 text-[18px] leading-relaxed text-[#CFE2E6] max-w-[58ch]">
              Cuatro entregables hechos con datos reales: dos informes sobre un dominio
              público, una nota de precios y un diagnóstico de sistema propio. Cada uno
              abre su informe completo.
            </p>
          </div>
          <nav aria-label="Contenido" className="hidden md:block border-t border-white/25 pt-5">
            <p className="text-[13px] text-[#A9CBD1]">Contenido</p>
            <ol className="mt-4 text-[16px] leading-snug">
              {demos.map((demo, i) => (
                <li key={demo.href} className="py-3 border-b border-white/15 last:border-0">
                  <Link href={demo.href} className="hover:text-[#9BD0D9] transition-colors">
                    <span className="text-[#A9CBD1] mr-3">{i + 1}</span>
                    {demo.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pt-16">
        <div className="space-y-20">
          {demos.map((demo, index) => (
            <Link
              key={demo.href}
              href={demo.href}
              className={`group flex flex-col gap-7 md:items-center md:gap-12 ${
                index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              <div className="md:w-[54%] shrink-0">
                <div className="rounded-xl overflow-hidden bg-white">
                  <Image
                    src={demo.preview}
                    alt={`Portada de ${demo.title}`}
                    width={1280}
                    height={900}
                    sizes="(max-width: 768px) 100vw, 620px"
                    unoptimized
                    className="w-full h-auto"
                  />
                </div>
              </div>
              <div className="md:w-[46%]">
                <p className="text-[13px] text-[var(--muted)]">{demo.subject}</p>
                <h2 className="display text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] mt-2 group-hover:text-[var(--accent)] transition-colors">
                  {demo.title}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[var(--muted)] max-w-[52ch]">
                  {demo.description}
                </p>
                <p className="mt-6 text-[15px] font-semibold text-[var(--accent)]">
                  Ver informe
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-20 pt-8 border-t border-[var(--line)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <p className="max-w-[62ch] text-[16px] leading-relaxed text-[var(--muted)]">
            Si quieres este mismo formato aplicado a tu sitio, tu categoría o tu
            sistema, escríbenos y definimos el alcance del primer informe.
          </p>
          <Link
            href="/contacto"
            className="text-[15px] font-semibold text-[var(--accent)] underline underline-offset-4 whitespace-nowrap"
          >
            Conversemos
          </Link>
        </div>
      </section>
    </main>
  );
}
