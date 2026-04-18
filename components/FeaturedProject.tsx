"use client";

import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { featured } from "@/lib/data";

export function FeaturedProject() {
  return (
    <section id="trabajo" className="border-b border-border">
      <div className="mx-auto max-w-[1360px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeader
          index="03"
          title="Proyecto destacado"
          kicker="case study · backend"
        />

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
          className="group relative overflow-hidden border border-border bg-surface transition-all hover:border-border-strong"
        >
          {/* inner decorative grid */}
          <div className="pointer-events-none absolute inset-0 opacity-30 grid-backdrop" />

          <div className="relative grid grid-cols-1 md:grid-cols-12">
            {/* left — meta */}
            <div className="border-b border-border px-6 py-6 md:col-span-4 md:border-b-0 md:border-r md:px-8 md:py-10">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                <span>/ {featured.code}</span>
                <span className="inline-flex items-center gap-2 text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {featured.status}
                </span>
              </div>

              <h3 className="mt-6 font-display text-4xl leading-[0.95] tracking-tight text-text md:text-5xl">
                {featured.name}
              </h3>
              <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.14em] text-text-dim">
                {featured.tagline}
              </p>

              <div className="mt-8 border-t border-border pt-6">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {featured.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={featured.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn flex items-center justify-between border border-accent bg-accent/5 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-accent transition-all hover:bg-accent hover:text-bg"
                >
                  <span className="flex items-center gap-2">
                    <ExternalLink size={13} />
                    demo en vivo
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  />
                </a>
                <a
                  href={featured.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn flex items-center justify-between border border-border px-4 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text transition-all hover:border-text"
                >
                  <span>repositorio</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>

            {/* right — description */}
            <div className="px-6 py-8 md:col-span-8 md:px-10 md:py-12">
              <p className="font-display text-2xl leading-[1.35] text-text md:text-[28px]">
                {featured.description}
              </p>

              <ul className="mt-10 grid grid-cols-1 gap-px bg-border sm:grid-cols-2">
                {featured.bullets.map((b, i) => (
                  <li
                    key={b}
                    className="bg-surface p-5 font-mono text-[13px] leading-snug text-text-dim"
                  >
                    <span className="mr-3 text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex items-center justify-between border-t border-border pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                <span>
                  url // <span className="text-text-dim">{featured.demo.replace("https://", "")}</span>
                </span>
                <span>rev · 2026</span>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
