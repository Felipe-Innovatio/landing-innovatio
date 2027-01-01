import type { MetadataRoute } from "next";
import { blogArticles } from "@/content/blog-meta";

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.innovatio-it.com").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: { path: string; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "/servicios", changeFrequency: "monthly", priority: 0.9 },
    { path: "/servicios/diagnostico", changeFrequency: "monthly", priority: 0.8 },
    { path: "/servicios/desarrollo", changeFrequency: "monthly", priority: 0.8 },
    { path: "/servicios/ia", changeFrequency: "monthly", priority: 0.8 },
    { path: "/servicios/ciberseguridad", changeFrequency: "monthly", priority: 0.8 },
    { path: "/servicios/datos", changeFrequency: "monthly", priority: 0.8 },
    { path: "/servicios/ecommerce", changeFrequency: "monthly", priority: 0.8 },
    { path: "/servicios/seo", changeFrequency: "monthly", priority: 0.8 },
    { path: "/servicios/hosting", changeFrequency: "monthly", priority: 0.8 },
    { path: "/servicios/mantenimiento", changeFrequency: "monthly", priority: 0.8 },
    { path: "/servicios/contenido", changeFrequency: "monthly", priority: 0.8 },
    { path: "/servicios/consultoria", changeFrequency: "monthly", priority: 0.8 },
    { path: "/nosotros", changeFrequency: "monthly", priority: 0.8 },
    { path: "/precios", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contacto", changeFrequency: "monthly", priority: 0.8 },
    { path: "/blog", changeFrequency: "monthly", priority: 0.9 },
    { path: "/demos", changeFrequency: "monthly", priority: 0.7 },
    { path: "/demos/auditoria", changeFrequency: "monthly", priority: 0.5 },
    { path: "/demos/monitoreo", changeFrequency: "monthly", priority: 0.5 },
    { path: "/demos/precios", changeFrequency: "monthly", priority: 0.5 },
    { path: "/demos/diagnostico", changeFrequency: "monthly", priority: 0.5 },
    { path: "/privacidad", changeFrequency: "monthly", priority: 0.5 },
  ];

  const blogPages: MetadataRoute.Sitemap = blogArticles.map((a) => ({
    url: `${baseUrl}/blog/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...pages.map((p) => ({
      url: `${baseUrl}${p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...blogPages,
  ];
}
