"use client";

import { motion } from "motion/react";
import { nav } from "@/lib/data";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
      className="sticky top-0 z-50 border-b border-border/80 bg-bg/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-5 md:px-10">
        <a
          href="#top"
          className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-text"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-accent pulse-dot" />
            <span className="relative h-2 w-2 rounded-full bg-accent" />
          </span>
          <span>david_varela</span>
          <span className="text-muted">//</span>
          <span className="hidden text-text-dim sm:inline">sec-analyst</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim transition-colors hover:text-text"
            >
              <span className="u-link">{item.label}</span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </motion.nav>
  );
}
