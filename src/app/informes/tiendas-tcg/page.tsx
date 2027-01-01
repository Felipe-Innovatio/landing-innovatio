import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Seguridad web en 55 tiendas TCG chilenas: informe 2026",
  description:
    "Auditamos 55 tiendas TCG chilenas con una petición GET a la portada. 51 respondieron. Resultados agregados: cabeceras, privacidad, cookies y rastreadores.",
  alternates: { canonical: "/informes/tiendas-tcg" },
};

const findings = [
  { label: "Sin Permissions-Policy", count: 43 },
  { label: "Sin Referrer-Policy", count: 41 },
  { label: "Sin enlace a política de privacidad", count: 32 },
  { label: "Cookies sin atributos de seguridad", count: 25 },
  { label: "Rastreadores sin gestor de consentimiento detectable", count: 22 },
  { label: "Sin Content-Security-Policy", count: 20 },
  { label: "Sin protección contra clickjacking", count: 19 },
  { label: "Sin HSTS", count: 16 },
  { label: "Sin meta descripción", count: 14 },
  { label: "Sin X-Content-Type-Options", count: 13 },
];

const max = 55;

export default function InformeTcgPage() {
  return (
    <main>
      <section className="max-w-5xl mx-auto px-6 pt-36 md:pt-44 pb-12 md:pb-16">
        <ScrollReveal>
          <h1
            className="display font-extrabold text-balance"
            style={{ fontSize: "clamp(38px, 6vw, 84px)", color: "var(--foreground)" }}
          >
            Seguridad web en 55 tiendas TCG chilenas.
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <p
            className="mt-7 text-base md:text-lg leading-relaxed max-w-2xl"
            style={{ color: "var(--muted)" }}
          >
            El 28 de diciembre de 2026 revisamos la portada de 55 tiendas que
            venden cartas coleccionables en Chile. Hicimos una petición GET a
            cada una, con datos públicos. No hubo autenticación, fuzzing ni
            pruebas de intrusión. Este es el resultado agregado.
          </p>
        </ScrollReveal>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-12 md:pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { n: "55", l: "tiendas revisadas" },
            { n: "51", l: "portadas con respuesta 200" },
            { n: "75,6", l: "índice promedio / 100" },
            { n: "273", l: "avisos en total" },
          ].map((s) => (
            <div key={s.l} className="border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="display text-4xl font-bold" style={{ color: "var(--foreground)" }}>
                {s.n}
              </p>
              <p className="mt-2 text-[13px] leading-snug" style={{ color: "var(--muted)" }}>
                {s.l}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px]" style={{ color: "var(--muted)" }}>
          De las 55, cuatro no respondieron en la revisión: dos por error TLS y
          dos por otros errores de red. No se evaluaron ni se nombran. El
          índice promedio se calcula solo sobre las 51 que respondieron.
        </p>
        <p className="mt-2 text-[13px]" style={{ color: "var(--muted)" }}>
          El índice orientativo es una suma ponderada de cabeceras, formularios,
          cookies y privacidad. Sirve para comparar sitios; no es una
          certificación ni un pentest.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-16 md:pb-20">
        <h2 className="display text-3xl md:text-4xl font-bold mb-2">Lo más frecuente</h2>
        <p className="text-[15px] mb-8 max-w-2xl" style={{ color: "var(--muted)" }}>
          Los avisos son de tres tipos: cabeceras que faltan, decisiones de
          privacidad y terceros que cargan antes de que la persona elija.
          Ninguno es una brecha confirmada.
        </p>

        <div className="border-t" style={{ borderColor: "var(--line)" }}>
          {findings.map((f) => (
            <div
              key={f.label}
              className="grid grid-cols-12 items-center gap-4 py-3"
              style={{ borderBottom: "1px solid var(--line)" }}
            >
              <p className="col-span-7 md:col-span-7 text-[14.5px]" style={{ color: "var(--foreground)" }}>
                {f.label}
              </p>
              <div className="hidden md:block md:col-span-4 h-2 w-full" style={{ background: "var(--surface-2)" }}>
                <div
                  className="h-2"
                  style={{ width: `${(f.count / max) * 100}%`, background: "var(--accent)" }}
                />
              </div>
              <p className="col-span-5 md:col-span-1 text-right display text-lg font-bold" style={{ color: "var(--foreground)" }}>
                {f.count}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px]" style={{ color: "var(--muted)" }}>
          Porcentajes sobre las 55 tiendas revisadas; la barra representa el
          conteo sobre 55. Un mismo sitio puede tener varios avisos.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-16 md:pb-20">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <h2 className="display text-3xl md:text-4xl font-bold mb-4">Qué encontramos</h2>
            <div className="flex flex-col gap-4 text-[15.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
              <p>
                43 de 55 tiendas no envían <code>Permissions-Policy</code> y 41
                no envían <code>Referrer-Policy</code>. Son cabeceras de bajo
                costo y de bajo impacto individual, pero dejan el sitio sin
                límites explícitos para cámara, micrófono, ubicación o
                referrer.
              </p>
              <p>
                32 de 55 no tienen un enlace visible a política de privacidad
                desde la portada; solo 19 lo tienen. 49 tienen al menos un
                formulario. Si el formulario pide datos, la política debería
                estar a un clic.
              </p>
              <p>
                22 de 55 cargan rastreadores de terceros sin un gestor de
                consentimiento detectable; 7 sí tienen uno. Es una revisión
                heurística: un gestor puede existir y no ser detectable con
                una sola petición.
              </p>
              <p>
                20 de 55 no tienen CSP, 19 no tienen protección contra
                clickjacking, 16 no tienen HSTS y 13 no tienen
                <code>X-Content-Type-Options</code>. Son las cabeceras que más
                se repiten en las listas de higiene web.
              </p>
            </div>
          </div>

          <aside className="border border-[var(--line)] bg-[var(--surface)] p-6 md:p-7">
            <h2 className="display text-2xl font-bold mb-3">Cómo se hizo</h2>
            <ul className="flex flex-col gap-3 text-[14.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
              <li>Una petición GET a la portada de cada tienda, el 28-dic-2026.</li>
              <li><code>User-Agent</code> identificable de Innovatio; sin login ni cookies de sesión.</li>
              <li>Revisión de cabeceras, cookies, formularios, enlaces y rastreadores visibles en el HTML.</li>
              <li>Sin pruebas de intrusión, sin fuzzing, sin acceso a servidores internos.</li>
              <li>Los resultados se revisaron a mano antes de publicar este resumen.</li>
            </ul>
            <div className="mt-6 pt-5 border-t" style={{ borderColor: "var(--line)" }}>
              <p className="text-[13.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
                No publicamos nombres ni URLs de las tiendas. Este informe es
                agregado y no es una acusación: una cabecera ausente no
                implica que el sitio haya sido comprometido.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-20 md:pb-28">
        <div
          className="rounded-[28px] px-7 py-10 md:px-12 md:py-14"
          style={{ background: "var(--accent)" }}
        >
          <h2 className="display font-bold" style={{ fontSize: "clamp(28px, 4vw, 48px)", color: "var(--on-accent)" }}>
            ¿Quieres saber cómo está tu tienda?
          </h2>
          <p className="mt-3 text-base max-w-xl" style={{ color: "rgba(255,255,255,0.85)" }}>
            Hacemos la misma revisión sobre tu portada y te entregamos un
            informe priorizado, con evidencia y plan de corrección.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link href="/contacto" className="pill-light">
              Pedir una revisión
            </Link>
            <Link href="/servicios/ciberseguridad" className="link-slide inline-flex items-center text-[15px] font-semibold" style={{ color: "var(--on-accent)" }}>
              Ver el servicio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
