import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Informes de ejemplo",
  description:
    "Cuatro entregables de Innovatio-IT hechos con datos reales: auditoría web, monitoreo mensual, precios de cafeteras y diagnóstico de sistema.",
  alternates: { canonical: "/demos" },
};

const demos = [
  {
    title: "Auditoría de superficie web",
    subject: "example.com",
    date: "1 de enero de 2027",
    description:
      "Revisión pasiva de la portada: cabeceras HTTP, metadatos, hallazgos priorizados y orden de corrección. 10 hallazgos, ninguno crítico.",
    href: "/demos/auditoria",
    preview: "/demos/previews/auditoria.png",
  },
  {
    title: "Informe de monitoreo mensual",
    subject: "example.com",
    date: "1 de enero de 2027",
    description:
      "El correo con la primera lectura de un sitio público: qué está abierto, qué se revisa cada mes y qué se compara en la próxima revisión.",
    href: "/demos/monitoreo",
    preview: "/demos/previews/monitoreo.png",
  },
  {
    title: "Cafeteras superautomáticas en Chile",
    subject: "Nota de mercado",
    date: "30 de diciembre de 2026",
    description:
      "42 modelos, 152 ofertas y 8 canales. Rango de precios por modelo, dispersión entre tiendas y casos con diferencias de hasta 50%.",
    href: "/demos/precios",
    preview: "/demos/previews/precios.png",
  },
  {
    title: "Pipeline de monitoreo de precios",
    subject: "Diagnóstico interno",
    date: "1 de enero de 2027",
    description:
      "Un sistema que produce buenos informes pero corre a mano. Mapa del pipeline, cinco riesgos, dos críticos y plan de 90 días.",
    href: "/demos/diagnostico",
    preview: "/demos/previews/diagnostico.png",
  },
];

export default function DemosPage() {
  return (
    <main
      className="pt-28 pb-24"
      style={{ background: "#e9e7e1", fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <section className="max-w-6xl mx-auto px-6">
        <header className="border-b-2 border-black pb-8">
          <p className="text-[12px] tracking-[0.04em] uppercase text-neutral-600">
            Innovatio-IT · Entregables
          </p>
          <h1
            className="mt-8 max-w-[16ch] text-[clamp(2.7rem,6.5vw,5rem)] leading-[1] tracking-[-0.035em]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            Informes de ejemplo
          </h1>
          <p className="mt-6 max-w-[68ch] text-[16.5px] leading-relaxed text-neutral-700">
            Cuatro entregables hechos con datos reales: un dominio público, precios
            públicos de una categoría y un sistema propio. Cada uno abre su página
            completa. Están fechados y no usan nombres ni datos de clientes.
          </p>
        </header>

        <div>
          {demos.map((demo) => (
            <Link
              key={demo.href}
              href={demo.href}
              className="group grid md:grid-cols-[310px_1fr] gap-7 py-8 border-b border-neutral-400 items-start"
            >
              <div className="border border-neutral-400 bg-white overflow-hidden">
                <Image
                  src={demo.preview}
                  alt={`Vista previa de ${demo.title}`}
                  width={1280}
                  height={900}
                  sizes="(max-width: 768px) 100vw, 310px"
                  unoptimized
                  className="w-full h-auto"
                />
              </div>
              <div className="md:pt-1">
                <p className="text-[12.5px] text-neutral-600">
                  {demo.subject} · {demo.date}
                </p>
                <h2
                  className="mt-2 text-[clamp(1.7rem,3vw,2.35rem)] leading-[1.05] tracking-[-0.025em] group-hover:underline"
                  style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                >
                  {demo.title}
                </h2>
                <p className="mt-3 max-w-[62ch] text-[14.5px] leading-relaxed text-neutral-700">
                  {demo.description}
                </p>
                <p className="mt-4 text-[13px] text-neutral-900">Abrir informe →</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <p className="max-w-[64ch] text-[14px] leading-relaxed text-neutral-700">
            Si quieres ver este mismo formato aplicado a tu sitio o a tu categoría,
            escríbenos. La primera conversación es de 20 minutos.
          </p>
          <Link
            href="/contacto"
            className="text-[14px] text-neutral-900 underline underline-offset-4 whitespace-nowrap"
          >
            Conversemos
          </Link>
        </div>
      </section>
    </main>
  );
}
