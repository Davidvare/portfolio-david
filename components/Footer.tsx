"use client";

import { profile } from "@/lib/data";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-border bg-bg">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-5 py-16 md:grid-cols-12 md:px-10 md:py-20">
        <div className="md:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            // fin de transmisión
          </p>
          <p className="mt-4 font-display text-5xl leading-[0.95] tracking-tight text-text md:text-7xl">
            Gracias por
            <br />
            <em className="text-accent">leer hasta acá</em>.
          </p>
        </div>
        <div className="flex flex-col justify-between md:col-span-5">
          <ul className="space-y-3 font-mono text-[12px] uppercase tracking-[0.14em] text-text-dim">
            <li className="flex items-baseline justify-between border-b border-border pb-2">
              <span>sujeto</span>
              <span className="text-text">{profile.shortName}</span>
            </li>
            <li className="flex items-baseline justify-between border-b border-border pb-2">
              <span>rol</span>
              <span className="text-text">{profile.role}</span>
            </li>
            <li className="flex items-baseline justify-between border-b border-border pb-2">
              <span>origen</span>
              <span className="text-text">{profile.location}</span>
            </li>
            <li className="flex items-baseline justify-between">
              <span>versión</span>
              <span className="text-text">2026.04 — rev.a</span>
            </li>
          </ul>
          <a
            href="#top"
            className="mt-10 inline-flex items-center gap-3 self-start border border-border px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim transition-all hover:border-text hover:text-text"
          >
            <ArrowUp size={14} />
            volver al inicio
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-5 py-5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted md:flex-row md:items-center md:px-10">
          <span>© {year} · {profile.shortName}. todos los derechos reservados.</span>
          <span>
            forjado con <span className="text-accent">cuidado</span> en buenos aires · next.js + motion
          </span>
        </div>
      </div>
    </footer>
  );
}
