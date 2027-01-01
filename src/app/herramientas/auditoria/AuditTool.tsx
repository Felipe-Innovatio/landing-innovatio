"use client";

import { FormEvent, useState } from "react";

interface Finding {
  severity: "alto" | "medio" | "bajo";
  title: string;
  evidence: string;
  why: string;
  fix: string;
}

interface Result {
  url: string;
  finalUrl: string;
  status: number;
  https: boolean;
  score: number;
  counts: { alto: number; medio: number; bajo: number };
  findings: Finding[];
  checkedAt: string;
}

const badge: Record<Finding["severity"], string> = {
  alto: "bg-[#fbeceb] text-[#7a1f1f] border-[#d5a3a0]",
  medio: "bg-[#fbf1e5] text-[#8a4b0f] border-[#dcc09b]",
  bajo: "bg-[#f5f5f2] text-[#4e5459] border-[var(--line-strong)]",
};

export default function AuditTool() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = (await res.json()) as Result & { error?: string };
      if (!res.ok) {
        setError(data.error ?? "No se pudo revisar el sitio.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Error de red. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="card p-6 md:p-7">
        <label htmlFor="audit-url" className="block text-[14px] font-semibold mb-2" style={{ color: "var(--foreground)" }}>
          URL pública de la portada
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="audit-url"
            type="url"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://tuempresa.cl"
            className="input flex-1"
          />
          <button type="submit" className="pill whitespace-nowrap" disabled={loading}>
            {loading ? "Revisando…" : "Revisar sitio"}
          </button>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed" style={{ color: "var(--muted)" }}>
          Hace una petición GET a la portada, como cualquier visitante. No usa
          credenciales, no hace fuzzing y no prueba vulnerabilidades. El
          resultado es orientativo.
        </p>
      </form>

      {error && (
        <div className="mt-5 border border-[#d5a3a0] bg-[#fbeceb] p-4 text-[14px]" style={{ color: "#7a1f1f" }}>
          {error}
        </div>
      )}

      {result && (
        <div className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b" style={{ borderColor: "var(--line)" }}>
            <div>
              <p className="text-[13px]" style={{ color: "var(--muted)" }}>
                Resultado para <span className="font-semibold" style={{ color: "var(--foreground)" }}>{result.finalUrl}</span>
              </p>
              <p className="mt-1 text-[13px]" style={{ color: "var(--muted)" }}>
                HTTP {result.status} · {result.https ? "HTTPS" : "sin HTTPS"} ·{" "}
                {new Date(result.checkedAt).toLocaleString("es-CL")}
              </p>
            </div>
            <div className="flex items-baseline gap-4">
              <div className="text-right">
                <p className="display text-4xl font-bold" style={{ color: "var(--foreground)" }}>{result.score}<span className="text-base font-medium" style={{ color: "var(--muted)" }}>/100</span></p>
                <p className="text-[12px]" style={{ color: "var(--muted)" }}>índice orientativo</p>
              </div>
              <div className="text-[13px] leading-relaxed" style={{ color: "var(--muted)" }}>
                {result.counts.alto} alto · {result.counts.medio} medio · {result.counts.bajo} bajo
              </div>
            </div>
          </div>

          {result.findings.length === 0 ? (
            <p className="mt-6 text-[15px]" style={{ color: "var(--muted)" }}>
              No aparecieron avisos en los puntos revisados. Eso no significa que
              el sitio sea seguro: solo que esta revisión pasiva no vio nada.
            </p>
          ) : (
            <div className="mt-2">
              {result.findings.map((f) => (
                <div key={f.title} className="grid md:grid-cols-12 gap-3 md:gap-5 py-5 border-b" style={{ borderColor: "var(--line)" }}>
                  <div className="md:col-span-3">
                    <span className={`inline-block border rounded-full px-2.5 py-1 text-[11px] font-bold ${badge[f.severity]}`}>
                      {f.severity}
                    </span>
                  </div>
                  <div className="md:col-span-9">
                    <h2 className="display text-xl font-bold" style={{ color: "var(--foreground)" }}>{f.title}</h2>
                    <p className="mt-1 text-[14px]" style={{ color: "var(--muted)" }}>{f.evidence}</p>
                    <p className="mt-2 text-[14px]" style={{ color: "var(--foreground)" }}><strong>Por qué importa:</strong> {f.why}</p>
                    <p className="mt-1 text-[14px]" style={{ color: "var(--muted)" }}><strong>Qué hacer:</strong> {f.fix}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => { setResult(null); setUrl(""); }}
            className="mt-6 text-[14px] font-semibold underline underline-offset-4"
            style={{ color: "var(--accent)" }}
          >
            Revisar otro sitio
          </button>
        </div>
      )}
    </div>
  );
}
