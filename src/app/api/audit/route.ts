import { NextResponse } from "next/server";
import dns from "node:dns/promises";
import net from "node:net";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Severity = "alto" | "medio" | "bajo";

interface Finding {
  severity: Severity;
  title: string;
  evidence: string;
  why: string;
  fix: string;
}

const UA = "InnovatioAuditDemo/1.0 (+https://www.innovatio-it.com)";
const MAX_BYTES = 600_000;
const hits = new Map<string, { count: number; reset: number }>();

function privateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const p = ip.split(".").map(Number);
    return (
      p[0] === 10 ||
      p[0] === 127 ||
      p[0] === 0 ||
      (p[0] === 169 && p[1] === 254) ||
      (p[0] === 172 && p[1] >= 16 && p[1] <= 31) ||
      (p[0] === 192 && p[1] === 168) ||
      (p[0] === 100 && p[1] >= 64 && p[1] <= 127)
    );
  }
  if (net.isIPv6(ip)) {
    const v = ip.toLowerCase();
    return v === "::1" || v === "::" || v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80");
  }
  return false;
}

async function assertPublicUrl(raw: string): Promise<URL> {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error("La URL no es válida.");
  }
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Solo se admite http o https.");
  const host = url.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("No se pueden revisar direcciones locales.");
  }
  if (net.isIP(host)) {
    if (privateIp(host)) throw new Error("No se pueden revisar direcciones privadas.");
    return url;
  }
  try {
    const found = await dns.lookup(host, { all: true });
    if (found.some((x) => privateIp(x.address))) throw new Error("No se pueden revisar direcciones privadas.");
  } catch (err) {
    if (err instanceof Error && err.message.includes("privadas")) throw err;
    throw new Error("No se pudo resolver el dominio.");
  }
  return url;
}

async function safeFetch(start: URL): Promise<{ res: Response; finalUrl: URL }> {
  let current = start;
  for (let i = 0; i < 4; i++) {
    await assertPublicUrl(current.toString());
    const res = await fetch(current, {
      redirect: "manual",
      signal: AbortSignal.timeout(9000),
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "es-CL,es;q=0.9,en;q=0.8",
      },
    });
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (!location) return { res, finalUrl: current };
      current = new URL(location, current);
      continue;
    }
    return { res, finalUrl: current };
  }
  throw new Error("Demasiadas redirecciones.");
}

function first(html: string, re: RegExp): string | null {
  const m = html.match(re);
  return m?.[1]?.trim() || null;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
  const now = Date.now();
  const bucket = hits.get(ip);
  if (!bucket || bucket.reset < now) hits.set(ip, { count: 1, reset: now + 60_000 });
  else if (bucket.count >= 8) return NextResponse.json({ error: "Demasiadas revisiones. Espera un minuto." }, { status: 429 });
  else bucket.count += 1;

  let body: { url?: string };
  try {
    body = (await req.json()) as { url?: string };
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido." }, { status: 400 });
  }
  const raw = body.url?.trim();
  if (!raw) return NextResponse.json({ error: "Falta la URL." }, { status: 400 });

  try {
    const start = await assertPublicUrl(raw);
    const { res, finalUrl } = await safeFetch(start);
    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.includes("html")) {
      return NextResponse.json({ error: "La URL no devolvió HTML." }, { status: 422 });
    }
    const buf = await res.arrayBuffer();
    const html = new TextDecoder("utf-8", { fatal: false }).decode(buf.slice(0, MAX_BYTES));
    const h = res.headers;
    const lower = html.toLowerCase();
    const cookies = (h as unknown as { getSetCookie?: () => string[] }).getSetCookie?.() ?? [];
    const findings: Finding[] = [];

    const add = (severity: Severity, title: string, evidence: string, why: string, fix: string) => {
      findings.push({ severity, title, evidence, why, fix });
    };

    if (!finalUrl.protocol.startsWith("https")) {
      add("alto", "El sitio no usa HTTPS", finalUrl.toString(), "El tráfico viaja sin cifrado.", "Instalar certificado y redirigir HTTP a HTTPS.");
    }
    const missing: Array<[string, string, string, string, string]> = [
      ["content-security-policy", "Sin Content-Security-Policy", "No se envió cabecera CSP.", "Un script de terceros o inyectado puede ejecutarse sin restricción.", "Publicar CSP en modo report-only y ajustar antes de bloquear."],
      ["strict-transport-security", "Sin HSTS", "No se envió Strict-Transport-Security.", "La primera visita puede hacerse por HTTP.", "Enviar max-age de al menos 6 meses."],
      ["x-frame-options", "Sin protección contra clickjacking", "No se envió X-Frame-Options ni frame-ancestors.", "El sitio puede incrustarse en otro dominio.", "Enviar X-Frame-Options: DENY o frame-ancestors 'self'."],
      ["x-content-type-options", "Sin X-Content-Type-Options", "No se envió nosniff.", "El navegador puede adivinar tipos de contenido.", "Enviar X-Content-Type-Options: nosniff."],
      ["referrer-policy", "Sin Referrer-Policy", "No se envió Referrer-Policy.", "La URL de origen puede filtrarse a terceros.", "Enviar strict-origin-when-cross-origin."],
      ["permissions-policy", "Sin Permissions-Policy", "No se envió Permissions-Policy.", "Cámara, micrófono y ubicación no tienen límites explícitos.", "Deshabilitar las capacidades que no se usan."],
    ];
    for (const [key, title, evidence, why, fix] of missing) {
      if (!h.get(key)) add("medio", title, evidence, why, fix);
    }

    if (!first(html, /<title[^>]*>([\s\S]*?)<\/title>/i)) {
      add("bajo", "Sin título de página", "No se encontró <title>.", "Afecta la pestaña y los resultados de búsqueda.", "Agregar un título descriptivo.");
    }
    if (!first(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)/i)) {
      add("bajo", "Sin meta descripción", "No se encontró meta description.", "Google puede inventar el texto del resultado.", "Escribir una descripción de 120 a 155 caracteres.");
    }
    if (!/<meta[^>]+name=["']viewport["']/i.test(html)) {
      add("medio", "Sin viewport móvil", "No se encontró meta viewport.", "El sitio se ve como escritorio reducido en celular.", "Agregar width=device-width, initial-scale=1.");
    }
    if (!/<html[^>]+lang=["'][a-z]{2}/i.test(html)) {
      add("bajo", "Sin atributo lang", "El elemento html no declara idioma.", "Afecta lectores de pantalla y traducción.", "Agregar lang=\"es\".");
    }
    const forms = (html.match(/<form\b/gi) ?? []).length;
    if (forms > 0 && !/href=["'][^"']*(privacidad|privacy)[^"']*["']/i.test(html)) {
      add("medio", "Formulario sin enlace a privacidad", `Se encontraron ${forms} formularios y ningún enlace a privacidad.`, "Si se piden datos personales, la política debe estar visible.", "Enlazar la política desde el formulario y el pie.");
    }
    const trackers: Array<[string, RegExp]> = [
      ["Google Tag Manager", /googletagmanager\.com/i],
      ["Google Analytics", /google-analytics\.com|gtag\/js/i],
      ["Meta Pixel", /connect\.facebook\.net|facebook\.com\/tr/i],
      ["Hotjar", /static\.hotjar\.com/i],
      ["Microsoft Clarity", /clarity\.ms/i],
      ["TikTok Pixel", /analytics\.tiktok\.com/i],
      ["DoubleClick", /doubleclick\.net/i],
    ];
    const foundTrackers = trackers.filter(([, re]) => re.test(html)).map(([name]) => name);
    const hasConsent = /cookiebot|onetrust|cookieyes|tarteaucitron|cookieconsent|cookie-consent|osano|iubenda|complianz|klaro|didomi|axeptio/i.test(lower);
    if (foundTrackers.length && !hasConsent) {
      add("medio", "Rastreadores sin gestor de consentimiento detectable", foundTrackers.join(", "), "Pueden cargar cookies de terceros antes de que la persona elija.", "Declarar los rastreadores y cargarlos tras el consentimiento.");
    }
    if (cookies.length) {
      const insecure = cookies.filter((c) => !/;\s*secure/i.test(c) || !/;\s*httponly/i.test(c));
      if (insecure.length) {
        add("medio", "Cookies sin Secure/HttpOnly", `${insecure.length} de ${cookies.length} cookies no tienen ambos atributos.`, "Una cookie sin Secure puede viajar por HTTP; sin HttpOnly, un script puede leerla.", "Agregar Secure y HttpOnly a las cookies de sesión.");
      }
    }
    const mixed = (html.match(/(?:src|href)=["']http:\/\//gi) ?? []).length;
    if (mixed) {
      add("medio", "Contenido mixto", `${mixed} recursos cargan por HTTP dentro de una página HTTPS.`, "El navegador puede bloquearlos o marcar la página como insegura.", "Servir todos los recursos por HTTPS.");
    }
    if (h.get("x-powered-by")) {
      add("bajo", "Cabecera X-Powered-By expuesta", h.get("x-powered-by") ?? "", "Revela framework y versión.", "Desactivar la cabecera.");
    }
    const imgs = (html.match(/<img\b(?![^>]*\balt=)[^>]*>/gi) ?? []).length;
    if (imgs > 0) {
      add("bajo", "Imágenes sin texto alternativo", `${imgs} imágenes no tienen atributo alt.`, "Lectores de pantalla no pueden describirlas.", "Agregar alt descriptivo o alt=\"\" si es decorativa.");
    }
    const score = Math.max(0, 100 - findings.reduce((n, f) => n + (f.severity === "alto" ? 15 : f.severity === "medio" ? 5 : 1), 0));
    const counts = {
      alto: findings.filter((f) => f.severity === "alto").length,
      medio: findings.filter((f) => f.severity === "medio").length,
      bajo: findings.filter((f) => f.severity === "bajo").length,
    };
    return NextResponse.json({
      url: raw,
      finalUrl: finalUrl.toString(),
      status: res.status,
      https: finalUrl.protocol === "https:",
      score,
      counts,
      findings,
      checkedAt: new Date().toISOString(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "No se pudo revisar el sitio.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
