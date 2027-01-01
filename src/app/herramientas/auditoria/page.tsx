import type { Metadata } from "next";
import AuditTool from "./AuditTool";

export const metadata: Metadata = {
  title: "Auditoría web exprés",
  description:
    "Revisa cabeceras, formularios, cookies y rastreadores de una portada pública. Una petición GET, sin registro y sin pruebas intrusivas.",
  alternates: { canonical: "/herramientas/auditoria" },
};

export default function AuditoriaPage() {
  return (
    <main>
      <section className="max-w-4xl mx-auto px-6 pt-36 md:pt-44 pb-10 md:pb-14">
        <h1
          className="display font-extrabold text-balance"
          style={{ fontSize: "clamp(38px, 6vw, 80px)", color: "var(--foreground)" }}
        >
          Auditoría web exprés
        </h1>
        <p className="mt-6 text-base md:text-lg leading-relaxed max-w-2xl" style={{ color: "var(--muted)" }}>
          Escribe la URL de una portada pública. La herramienta hace una
          petición GET, revisa cabeceras, formularios, cookies y rastreadores
          visibles, y devuelve un informe corto con lo que encontró.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-20 md:pb-28">
        <AuditTool />
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-20 md:pb-28">
        <div className="border-t pt-6" style={{ borderColor: "var(--line)" }}>
          <h2 className="display text-2xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
            Qué revisa y qué no
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-[14.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
            <div>
              <p className="font-semibold mb-2" style={{ color: "var(--foreground)" }}>Revisa</p>
              <ul className="list-disc pl-5 flex flex-col gap-1.5">
                <li>Cabeceras de seguridad de la portada.</li>
                <li>Formularios y enlace a política de privacidad.</li>
                <li>Cookies y atributos Secure/HttpOnly.</li>
                <li>Rastreadores de terceros y consentimiento detectable.</li>
                <li>Metadatos básicos, imágenes sin alt y contenido mixto.</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2" style={{ color: "var(--foreground)" }}>No revisa</p>
              <ul className="list-disc pl-5 flex flex-col gap-1.5">
                <li>Subpáginas, paneles privados ni APIs internas.</li>
                <li>Pruebas de intrusión, fuzzing ni explotación.</li>
                <li>Revisión de código o de infraestructura.</li>
                <li>Asesoría legal.</li>
              </ul>
            </div>
          </div>
          <p className="mt-5 text-[13px] leading-relaxed" style={{ color: "var(--muted)" }}>
            El índice es orientativo: suma avisos por severidad. No es una
            certificación ni reemplaza una auditoría con alcance y evidencia.
          </p>
        </div>
      </section>
    </main>
  );
}
