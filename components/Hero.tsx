"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";
import { ScrambleText } from "./ScrambleText";
import { Seal } from "./Seal";

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as [number, number, number, number] },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative border-b border-border"
    >
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-60" />
      <div className="relative mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-5 py-16 md:grid-cols-12 md:gap-10 md:px-10 md:py-28">
        {/* left column */}
        <div className="md:col-span-8">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="mb-10 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim"
          >
            <span className="border border-border px-2 py-1 text-muted">/ 00</span>
            <span>expediente // {profile.initials.toLowerCase()}-2026</span>
            <span className="text-muted">·</span>
            <span className="inline-flex items-center gap-2 text-accent">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-accent pulse-dot" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {profile.status}
            </span>
          </motion.div>

          <motion.p
            custom={1}
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="mb-4 font-display text-3xl italic text-text-dim md:text-4xl"
          >
            hola, soy
          </motion.p>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="mb-1 flex flex-wrap items-center gap-4 md:gap-8"
          >
            <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.88] tracking-[-0.02em] text-text">
              <ScrambleText text="David" as="span" className="cursor-default" />{" "}
              <span className="italic text-text-dim">Varela</span>
            </h1>
            <Seal size={96} className="hidden md:inline-grid" />
            <Seal size={72} className="md:hidden" />
          </motion.div>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="mt-8 max-w-2xl font-mono text-sm leading-relaxed text-text-dim md:text-[15px]"
          >
            <span className="text-accent">{">"}</span> estudiante_ciberseguridad · google_cybersecurity_professional · argentina_gmt-3
            <br />
            <span className="text-muted">// </span>
            en transición desde el liderazgo operativo hacia la defensa digital. aprendiendo a pensar como atacante para proteger como analista.
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#trabajo"
              className="group inline-flex h-11 items-center gap-3 border border-accent px-5 font-mono text-[11px] uppercase tracking-[0.22em] text-text transition-all hover:bg-accent hover:text-bg"
            >
              explorar proyectos
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contacto"
              className="group inline-flex h-11 items-center gap-3 border border-border px-5 font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim transition-all hover:border-text hover:text-text hover:bg-elevated"
            >
              contactame
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.dl
            custom={5}
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="mt-14 grid max-w-xl grid-cols-3 gap-px border border-border bg-border"
          >
            <Meta label="ubicación" value={profile.location} />
            <Meta label="zona" value={profile.timezone} />
            <Meta label="estado" value="en formación" />
          </motion.dl>
        </div>

        {/* right column: photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative md:col-span-4 md:pt-4"
        >
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[360px]">
            {/* corner ticks */}
            <Ticks />
            {/* frame */}
            <div className="relative h-full w-full overflow-hidden border border-border bg-surface">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                priority
                sizes="(min-width: 768px) 360px, 80vw"
                className="object-cover opacity-95 contrast-[1.02] saturate-[0.85]"
              />
              {/* overlay gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
              {/* metadata strip */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-border/70 bg-bg/85 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim backdrop-blur">
                <span>id · {profile.initials}-01</span>
                <span className="text-accent">REC</span>
              </div>
            </div>
            {/* caption */}
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              <span>sujeto / {profile.shortName.toLowerCase()}</span>
              <span>ref · {profile.initials.toLowerCase()}_2026</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* marquee bottom strip */}
      <div className="overflow-hidden border-t border-border bg-surface/60">
        <div className="marquee-track flex gap-12 whitespace-nowrap py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 gap-12">
              <span>→ cybersecurity analyst (i.t.)</span>
              <span className="text-muted">●</span>
              <span>→ linux · python · sql</span>
              <span className="text-muted">●</span>
              <span>→ lead of veintitrés salón</span>
              <span className="text-muted">●</span>
              <span>→ built for the blue team</span>
              <span className="text-muted">●</span>
              <span>→ argentina / gmt-3</span>
              <span className="text-muted">●</span>
              <span className="text-accent">→ disponible para entrevistas</span>
              <span className="text-muted">●</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-bg px-4 py-3">
      <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
        {label}
      </dt>
      <dd className="mt-1 font-mono text-[12px] uppercase tracking-[0.12em] text-text">
        {value}
      </dd>
    </div>
  );
}

function Ticks() {
  return (
    <>
      <span className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-accent" />
      <span className="absolute -right-2 -top-2 h-4 w-4 border-r border-t border-accent" />
      <span className="absolute -bottom-2 -left-2 h-4 w-4 border-b border-l border-accent" />
      <span className="absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-accent" />
    </>
  );
}
