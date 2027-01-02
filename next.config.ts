import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.google.com https://www.gstatic.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://www.google.com https://www.google-analytics.com https://www.googletagmanager.com; frame-src https://www.google.com;" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: [{ type: "host", value: "demo.innovatio-it.com" }], destination: "/demos" },
        { source: "/", has: [{ type: "host", value: "auditoria.innovatio-it.com" }], destination: "/demos/auditoria" },
        { source: "/", has: [{ type: "host", value: "monitoreo.innovatio-it.com" }], destination: "/demos/monitoreo" },
        { source: "/", has: [{ type: "host", value: "precios.innovatio-it.com" }], destination: "/demos/precios" },
        { source: "/", has: [{ type: "host", value: "diagnostico.innovatio-it.com" }], destination: "/demos/diagnostico" },
      ],
      afterFiles: [
        { source: "/demos/auditoria", destination: "/demos/auditoria/index.html" },
        { source: "/demos/monitoreo", destination: "/demos/monitoreo/index.html" },
        { source: "/demos/precios", destination: "/demos/precios/index.html" },
        { source: "/demos/diagnostico", destination: "/demos/diagnostico/index.html" },
      ],
    };
  },
};

export default nextConfig;
