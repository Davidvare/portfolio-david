"use client";

import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { techStack } from "@/lib/data";

export function TechStack() {
  return (
    <section id="stack" className="border-b border-border bg-surface/30">
      <div className="mx-auto max-w-[1360px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeader
          index="02"
          title="Stack técnico"
          kicker="inventario · rev.2026.04"
        >
          <p className="mt-6 max-w-2xl font-mono text-sm leading-relaxed text-text-dim">
            <span className="text-muted">{">"} </span>
            clasificación por categoría y estado. lo que domino, lo que estudio y lo que se encuentra en cola de aprendizaje.
          </p>
        </SectionHeader>

        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2">
          {techStack.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group relative bg-bg p-6 transition-colors hover:bg-surface md:p-8"
            >
              <header className="mb-6 flex items-baseline justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  / {cat.index}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim">
                  {cat.category}
                </span>
              </header>
              <ul className="space-y-4">
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 border-b border-dashed border-border/60 pb-3 last:border-b-0"
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                          item.status === "learning" ? "text-accent" : "text-muted"
                        }`}
                      >
                        {item.status === "learning" ? "◈" : "✓"}
                      </span>
                      <span className="font-display text-2xl leading-none text-text md:text-3xl">
                        {item.name}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-dim">
                      {item.meta}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          <span>leyenda</span>
          <span className="text-muted">—</span>
          <span>
            <span className="text-accent">◈</span> en aprendizaje activo
          </span>
          <span>
            <span className="text-text-dim">✓</span> competente
          </span>
        </div>
      </div>
    </section>
  );
}
