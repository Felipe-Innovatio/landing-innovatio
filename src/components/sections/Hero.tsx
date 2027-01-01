import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 pt-36 md:pt-44 pb-20 md:pb-28 relative">
        <ScrollReveal>
          <h1
            className="display font-extrabold text-balance"
            style={{ fontSize: "clamp(38px, 5.8vw, 80px)", color: "var(--foreground)" }}
          >
            El que cotiza{" "}
            <br className="hidden md:inline" />
            es el que programa.
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <p
            className="mt-7 text-lg md:text-xl leading-relaxed max-w-xl"
            style={{ color: "var(--muted)" }}
          >
            Desarrollo, servidores, seguridad e IA. La misma persona que te
            responde construye el sistema, y el código queda en tu repositorio.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={220}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/contacto" className="pill">
              Agendar 20 minutos
            </Link>
            <Link href="/demos/auditoria" className="pill-ghost">
              Ver un entregable
            </Link>
          </div>
        </ScrollReveal>

        <div className="hidden xl:flex flex-col absolute right-0 bottom-16 w-[260px]">
          <p className="text-[14px] font-semibold mb-3" style={{ color: "var(--foreground)" }}>
            Entregables de ejemplo
          </p>
          <div className="flex flex-col gap-2 text-[14px]">
            <Link href="/demos/auditoria" className="link-slide self-start" style={{ color: "var(--muted)" }}>
              Auditoría web
            </Link>
            <Link href="/demos/monitoreo" className="link-slide self-start" style={{ color: "var(--muted)" }}>
              Monitoreo mensual
            </Link>
            <Link href="/demos/precios" className="link-slide self-start" style={{ color: "var(--muted)" }}>
              Monitoreo de precios
            </Link>
            <Link href="/demos/diagnostico" className="link-slide self-start" style={{ color: "var(--muted)" }}>
              Diagnóstico de sistema
            </Link>
          </div>
          <p className="mt-4 text-[12px]" style={{ color: "var(--muted)" }}>
            Datos simulados.
          </p>
        </div>
      </div>
    </section>
  );
}
