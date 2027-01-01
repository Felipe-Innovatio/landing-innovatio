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
              Cuéntanos tu proyecto
            </Link>
            <Link href="/herramientas/auditoria" className="pill-ghost">
              Probar la auditoría
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
