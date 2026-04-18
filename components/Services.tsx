"use client";

import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { services } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export function Services() {
  return (
    <section id="servicios" className="border-b border-border bg-surface/30">
      <div className="mx-auto max-w-[1360px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeader
          index="04"
          title="Servicios que ofrezco"
          kicker="capabilities · backend + devops"
        >
          <p className="mt-6 max-w-2xl font-mono text-sm leading-relaxed text-text-dim">
            <span className="text-muted">{">"} </span>
            capacidades construidas alrededor de Peluquería Veintitrés y otros
            experimentos internos. todo ejecutable, probado y versionado.
          </p>
        </SectionHeader>

        <ul className="divide-y divide-border border-y border-border">
          {services.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="group grid grid-cols-12 items-baseline gap-4 px-2 py-6 transition-colors hover:bg-elevated/50 md:px-6 md:py-8"
            >
              <span className="col-span-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted md:col-span-1">
                {s.n}
              </span>
              <h3 className="col-span-10 font-display text-2xl leading-[1.1] tracking-tight text-text transition-colors group-hover:text-accent md:col-span-6 md:text-4xl">
                {s.title}
              </h3>
              <span className="col-span-12 font-mono text-[11px] uppercase tracking-[0.14em] text-text-dim md:col-span-4 md:text-right">
                {s.meta}
              </span>
              <span className="col-span-12 hidden items-center justify-end text-muted transition-colors group-hover:text-accent md:col-span-1 md:flex">
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          <span>{services.length} capacidades activas</span>
          <span>siguiente revisión · 2026.Q3</span>
        </div>
      </div>
    </section>
  );
}
