"use client";

import { useState } from "react";

export default function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // sin acceso al portapapeles
    }
  };

  const shareText = encodeURIComponent(`${title} — Innovatio-IT`);

  const openShare = (href: string) => {
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const handleWhatsApp = () => {
    const url = encodeURIComponent(window.location.href);
    openShare(`https://wa.me/?text=${shareText}%20${url}`);
  };

  const handleLinkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    openShare(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`);
  };

  const itemStyle = {
    background: "var(--surface)",
    border: "1px solid var(--line)",
    color: "var(--foreground)",
  };

  const buttonClass =
    "text-[13.5px] font-semibold px-4 py-2 rounded-full transition-transform duration-200 hover:-translate-y-0.5";

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="text-[13px] font-semibold mr-1" style={{ color: "var(--muted)" }}>
        Compartir
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className={buttonClass}
        style={{ ...itemStyle, cursor: "pointer" }}
      >
        {copied ? "¡Copiado!" : "Copiar link"}
      </button>
      <button
        type="button"
        onClick={handleWhatsApp}
        className={buttonClass}
        style={{ ...itemStyle, cursor: "pointer" }}
      >
        WhatsApp
      </button>
      <button
        type="button"
        onClick={handleLinkedIn}
        className={buttonClass}
        style={{ ...itemStyle, cursor: "pointer" }}
      >
        LinkedIn
      </button>
    </div>
  );
}
