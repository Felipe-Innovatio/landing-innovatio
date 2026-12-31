import { Resend } from "resend";
import { z } from "zod";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Simple in-memory rate limiter: max 3 requests per IP per 10 minutes
const rateMap = new Map<string, { count: number; resetAt: number }>();
const LIMIT = 3;
const WINDOW_MS = 10 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= LIMIT) return false;
  entry.count++;
  return true;
}

const resend = new Resend(process.env.RESEND_API_KEY);

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  service: z.string().min(1),
  website: z.string().max(200).optional(),
  budget: z.string().max(40).optional(),
  message: z.string().min(10),
  recaptchaToken: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Demasiados intentos. Espera unos minutos antes de volver a intentarlo." },
      { status: 429 }
    );
  }

  const body: unknown = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });
  }

  const { name, email, service, website, budget, message, recaptchaToken } = parsed.data;

  // Verify reCAPTCHA v3 only if configured
  if (recaptchaToken && process.env.RECAPTCHA_SECRET_KEY) {
    const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${recaptchaToken}`,
    });

    const verifyData = await verifyRes.json() as { success: boolean; score: number; action: string; hostname: string };

    console.log("[reCAPTCHA] score:", verifyData.score, "| action:", verifyData.action, "| host:", verifyData.hostname);

    if (!verifyData.success || verifyData.score < 0.5) {
      return NextResponse.json(
        { error: "Verificación de seguridad fallida. Intenta nuevamente." },
        { status: 400 }
      );
    }
  }

  const serviceLabels: Record<string, string> = {
    diagnostico: "Diagnóstico de sistema",
    desarrollo: "Diseño y Desarrollo",
    ia: "Automatización con IA",
    ciberseguridad: "Ciberseguridad",
    datos: "Datos y monitoreo",
    ecommerce: "E-commerce",
    seo: "SEO técnico",
    hosting: "Hosting e Infraestructura",
    mantenimiento: "Mantención web",
    contenido: "Contenido con IA",
    consultoria: "Consultoría Tecnológica",
  };
  const budgetLabels: Record<string, string> = {
    "menos-500": "Menos de $500.000",
    "500-1500": "$500.000 a $1.500.000",
    "1500-5000": "$1.500.000 a $5.000.000",
    "mas-5000": "Más de $5.000.000",
    "no-se": "Aún no lo sé",
  };

  const { error } = await resend.emails.send({
    from: "Innovatio-IT <contacto@innovatio-it.com>",
    to: [process.env.CONTACT_EMAIL ?? "contacto@innovatio-it.com"],
    replyTo: email,
    subject: `[Contacto] ${name} — ${serviceLabels[service] ?? service}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
        <div style="background: #06080f; padding: 24px 32px; border-radius: 8px 8px 0 0;">
          <p style="color: #378ADD; font-weight: 600; font-size: 18px; margin: 0;">
            innovatio<span style="color: #85B7EB;">-it</span>
          </p>
        </div>
        <div style="border: 1px solid #e5e7eb; border-top: none; padding: 32px; border-radius: 0 0 8px 8px;">
          <h2 style="margin: 0 0 24px; font-size: 20px;">Nuevo mensaje de contacto</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; width: 120px;">Nombre</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 500;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">
                <a href="mailto:${email}" style="color: #378ADD;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280;">Servicio</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${serviceLabels[service] ?? service}</td>
            </tr>
            ${website ? `<tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280;">Sitio web</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${website}</td>
            </tr>` : ""}
            ${budget ? `<tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280;">Presupuesto</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;">${budgetLabels[budget] ?? budget}</td>
            </tr>` : ""}
          </table>
          <div style="margin-top: 24px;">
            <p style="color: #6b7280; margin: 0 0 8px; font-size: 14px;">Mensaje</p>
            <p style="background: #f9fafb; border-radius: 6px; padding: 16px; margin: 0; line-height: 1.6;">${message}</p>
          </div>
          <p style="margin: 24px 0 0; font-size: 13px; color: #9ca3af;">
            Puedes responder directamente a este email — llegará a ${email}
          </p>
        </div>
      </div>
    `,
  });

  if (error) {
    return NextResponse.json({ error: "Error al enviar el mensaje" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
