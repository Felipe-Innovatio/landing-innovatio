import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

const values = [
  {
    title: "Quien cotiza es quien construye",
    desc: "La persona que cotiza el proyecto es la misma que lo construye y la que responde después. No hay intermediarios entre el cliente y el equipo técnico.",
  },
  {
    title: "Usamos IA y la revisamos",
    desc: "Escribimos código y documentación con apoyo de modelos de lenguaje. Cada entrega la revisa otra persona del equipo antes de llegar a producción.",
  },
  {
    title: "El código es del cliente",
    desc: "Cada proyecto se arma para tu caso, no sobre un tema comprado. El repositorio queda a nombre del cliente desde el primer día, con su documentación.",
  },
];

export default function NosotrosPage() {
  return (
    <main>
      <section className="max-w-6xl mx-auto px-6 pt-36 md:pt-44 pb-14 md:pb-20">
        <ScrollReveal>
          <h1
            className="display font-extrabold"
            style={{ fontSize: "clamp(38px, 6vw, 84px)", color: "var(--foreground)" }}
          >
            Un equipo pequeño
            <br />
            de ingenieros senior.
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={120}>
          <p className="mt-7 text-base md:text-lg leading-relaxed max-w-xl" style={{ color: "var(--muted)" }}>
            Cada proyecto lo toma una persona del equipo, la misma que lo cotiza y
            lo construye. Trabajamos desde Santiago, de forma remota para clientes
            de Chile y Latinoamérica.
          </p>
        </ScrollReveal>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 md:pb-28">
        <div style={{ borderTop: "1px solid var(--line)" }}>
          {values.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 80}>
              <div
                className="grid md:grid-cols-12 gap-3 md:gap-10 py-7 md:py-9"
                style={{ borderBottom: "1px solid var(--line)" }}
              >
                <h2 className="display text-xl md:text-2xl font-bold md:col-span-4 text-balance" style={{ color: "var(--foreground)" }}>
                  {v.title}
                </h2>
                <p className="md:col-span-8 text-[15px] leading-relaxed max-w-[65ch]" style={{ color: "var(--muted)" }}>
                  {v.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 md:pb-28">
        <ScrollReveal>
          <div
            className="rounded-[28px] px-7 py-12 md:px-14 md:py-16"
            style={{ background: "var(--accent)" }}
          >
            <h2 className="display font-bold" style={{ fontSize: "clamp(28px, 4vw, 52px)", color: "var(--on-accent)" }}>
              Conversemos
            </h2>
            <p className="mt-3 text-base max-w-md" style={{ color: "rgba(255,255,255,0.85)" }}>
              Agenda una llamada de veinte minutos. Si el proyecto encaja, enviamos la propuesta por escrito en menos de 24 horas.
            </p>
            <Link href="/contacto" className="pill-light mt-7">
              Contactar
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
