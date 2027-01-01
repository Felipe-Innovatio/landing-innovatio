import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

const offers = [
  {
    name: "Sitio corporativo",
    list: "$1.800.000",
    price: "$1.200.000",
    detail: "Hasta 8 páginas, CMS y SEO técnico. 4 a 6 semanas.",
  },
  {
    name: "Landing page",
    list: "$690.000",
    price: "$490.000",
    detail: "Una página con diseño a medida y formulario. 2 a 3 semanas.",
  },
  {
    name: "Auditoría de seguridad",
    list: "$300.000",
    price: "$300.000",
    detail: "Dependencias, accesos y configuraciones. Informe priorizado.",
  },
];

export default function Launch() {
  return (
    <section
      id="apertura"
      className="py-20 md:py-28"
      style={{ background: "var(--foreground)", color: "var(--background)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <ScrollReveal className="md:col-span-5">
            <h2
              className="display font-bold"
              style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
            >
              Enero de 2027:
              <br />
              tres cupos de apertura.
            </h2>
            <p
              className="mt-5 text-[15.5px] leading-relaxed max-w-md"
              style={{ color: "rgba(242,242,240,0.75)" }}
            >
              Si tienes un proyecto para enero, reservamos tres cupos. La
              propuesta y el alcance se cierran antes del 31.
            </p>
            <Link href="/contacto" className="pill-light mt-8">
              Reservar un cupo
            </Link>
            <p className="mt-4 text-[13.5px]" style={{ color: "rgba(242,242,240,0.65)" }}>
              Pesos chilenos, sin IVA. 50% al inicio y 50% al entregar.
            </p>
          </ScrollReveal>

          <div className="md:col-span-7">
            {offers.map((o, i) => (
              <ScrollReveal key={o.name} delay={i * 70}>
                <div
                  className="py-5 md:py-6"
                  style={{ borderTop: "1px solid rgba(242,242,240,0.25)" }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="display text-xl md:text-2xl font-bold">{o.name}</h3>
                    <p className="flex items-baseline gap-2">
                      {o.list !== o.price && (
                        <span
                          className="text-[13px]"
                          style={{ color: "rgba(242,242,240,0.65)" }}
                        >
                          normal {o.list}
                        </span>
                      )}
                      <span
                        className="display text-2xl font-bold"
                        style={{ color: "var(--accent-on-ink)" }}
                      >
                        {o.price}
                      </span>
                    </p>
                  </div>
                  <p
                    className="mt-2 text-[14.5px] leading-relaxed"
                    style={{ color: "rgba(242,242,240,0.7)" }}
                  >
                    {o.detail}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
