"use client";

import { CSSProperties, ReactNode, useEffect, useRef } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** retraso en ms para escalonar elementos */
  delay?: number;
}

export default function ScrollReveal({
  children,
  className = "",
  style,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Lo que ya está en pantalla nunca se oculta: el contenido se ve sin JS y al instante.
    const rect = el.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyVisible) return;

    el.classList.add("reveal-wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const mergedStyle: CSSProperties | undefined =
    style || delay
      ? { ...style, ...(delay ? { transitionDelay: `${delay}ms` } : {}) }
      : undefined;

  return (
    <div ref={ref} className={`reveal ${className}`} style={mergedStyle}>
      {children}
    </div>
  );
}
