"use client";

import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { education, experience } from "@/lib/data";

type Entry = {
  code: string;
  title: string;
  issuer: string;
  period: string;
  status: string;
  bullets: readonly string[] | string[];
};

export function Experience() {
  return (
    <section id="formacion" className="border-b border-border">
      <div className="mx-auto max-w-[1360px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeader
          index="05"
          title="Formación & experiencia"
          kicker="timeline · presente"
        />

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-10">
          <div>
            <h3 className="mb-6 flex items-baseline justify-between border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim">
              <span>05.A — formación</span>
              <span className="text-muted">{education.length} entrada(s)</span>
            </h3>
            <ul className="space-y-6">
              {education.map((e, i) => (
                <Entry key={e.code} entry={e} delay={i * 0.06} />
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-6 flex items-baseline justify-between border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim">
              <span>05.B — experiencia</span>
              <span className="text-muted">{experience.length} entrada(s)</span>
            </h3>
            <ul className="space-y-6">
              {experience.map((e, i) => (
                <Entry key={e.code} entry={e} delay={i * 0.06} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Entry({ entry, delay = 0 }: { entry: Entry; delay?: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay }}
      className="border border-border bg-surface/40 p-5 md:p-6"
    >
      <header className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
        <span>/ {entry.code}</span>
        <span className="inline-flex items-center gap-2 text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {entry.status}
        </span>
      </header>
      <h4 className="font-display text-2xl leading-[1.15] tracking-tight text-text md:text-[28px]">
        {entry.title}
      </h4>
      <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.14em] text-text-dim">
        {entry.issuer} · {entry.period}
      </p>
      <ul className="mt-5 space-y-2 border-t border-dashed border-border/60 pt-4">
        {entry.bullets.map((b) => (
          <li
            key={b}
            className="flex items-start gap-3 font-mono text-[13px] leading-snug text-text-dim"
          >
            <span className="mt-1.5 h-1 w-3 flex-shrink-0 bg-text-dim/60" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </motion.li>
  );
}
