"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  index: string;
  title: string;
  kicker?: string;
  children?: ReactNode;
};

export function SectionHeader({ index, title, kicker, children }: Props) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      className="mb-12 flex flex-col gap-4 md:mb-16"
    >
      <div className="flex items-baseline justify-between gap-6 border-b border-border pb-3">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            / {index}
          </span>
          {kicker ? (
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim md:inline">
              {kicker}
            </span>
          ) : null}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          ——
        </span>
      </div>
      <h2 className="font-display text-5xl leading-[0.95] tracking-tight text-text md:text-6xl">
        {title}
      </h2>
      {children}
    </motion.header>
  );
}
