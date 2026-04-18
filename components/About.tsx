"use client";

import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { pythonSnippet } from "@/lib/data";

export function About() {
  return (
    <section id="sobre" className="border-b border-border">
      <div className="mx-auto max-w-[1360px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeader
          index="01"
          title="Sobre mí"
          kicker="biografía operativa · 2026"
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <p className="font-display text-2xl leading-[1.35] text-text md:text-3xl">
                Estoy en transición desde la gestión operativa hacia la{" "}
                <em className="text-accent">ciberseguridad</em> — con la convicción
                de que liderar equipos y defender sistemas requieren la misma
                disciplina.
              </p>
              <p className="text-[15px] leading-relaxed text-text-dim md:text-base">
                Hoy lidero el equipo de{" "}
                <span className="text-text">Veintitrés Salón</span>, donde diseño
                estrategias de proyecto, coordino gente y optimizo procesos
                administrativos. En paralelo curso la carrera de Ciberseguridad y
                la <span className="text-text">Certificación de Google como Analista en Ciberseguridad</span>,
                absorbiendo fundamentos de redes, Linux, SIEM y respuesta a
                incidentes.
              </p>
              <p className="text-[15px] leading-relaxed text-text-dim md:text-base">
                Mis primeros pasos en <span className="text-text">Python</span>{" "}
                están orientados a la automatización: scripts que reducen
                fricción operativa y pequeñas herramientas defensivas que me
                ayudan a entender cómo los atacantes piensan y cómo detenerlos.
              </p>

              <div className="mt-10 border border-border bg-surface/50 p-5 md:p-6">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  <span className="text-accent">● AHORA_</span>
                  <span>status · running</span>
                </div>
                <p className="font-mono text-[13px] leading-relaxed text-text-dim">
                  estudiando fundamentos de redes y análisis de logs ·
                  configurando laboratorios virtuales en VirtualBox para
                  practicar triage · documentando cada ejercicio en{" "}
                  <span className="text-text">runbooks reutilizables</span> —
                  porque el valor que traigo no es solo técnico: es la
                  disciplina de dejar el conocimiento escrito para que cualquier
                  equipo pueda ejecutarlo sin depender de una sola cabeza.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-5"
          >
            <CodeCard snippet={pythonSnippet} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CodeCard({ snippet }: { snippet: string }) {
  return (
    <figure className="relative">
      <div className="relative overflow-hidden border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-danger/70" />
            <span className="h-2 w-2 rounded-full bg-muted" />
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="ml-3 text-text-dim">vigilia.py</span>
          </div>
          <span className="text-muted">py · 3.12</span>
        </div>
        <pre className="code-block overflow-x-auto px-4 py-4 md:py-5">
          <SyntaxHighlighted source={snippet} />
        </pre>
        <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          <span>ln · 13</span>
          <span className="text-accent">● salida · top 5</span>
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
        fig. 01 — automatización defensiva · agrupar intentos fallidos de ssh
      </figcaption>
    </figure>
  );
}

function SyntaxHighlighted({ source }: { source: string }) {
  // minimal token coloring — intentional hand-rolled highlight to keep deps light
  const lines = source.split("\n");
  return (
    <code>
      {lines.map((line, i) => (
        <span key={i} className="block">
          <span className="mr-4 inline-block w-5 select-none text-right text-muted">
            {String(i + 1).padStart(2, "0")}
          </span>
          {highlightLine(line)}
        </span>
      ))}
    </code>
  );
}

function highlightLine(line: string) {
  if (line.trim().startsWith("#")) {
    return <span className="code-cmt">{line}</span>;
  }

  const tokens: { t: string; c?: string }[] = [];
  const pattern =
    /(\bfrom\b|\bimport\b|\bfor\b|\bin\b|\bif\b|\bdef\b|\breturn\b|\blambda\b)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+\b)|(\b[A-Za-z_][A-Za-z_0-9]*(?=\())|(#.*$)/g;

  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(line)) !== null) {
    if (m.index > last) tokens.push({ t: line.slice(last, m.index) });
    if (m[1]) tokens.push({ t: m[1], c: "code-kw" });
    else if (m[2]) tokens.push({ t: m[2], c: "code-str" });
    else if (m[3]) tokens.push({ t: m[3], c: "code-num" });
    else if (m[4]) tokens.push({ t: m[4], c: "code-fn" });
    else if (m[5]) tokens.push({ t: m[5], c: "code-cmt" });
    last = pattern.lastIndex;
  }
  if (last < line.length) tokens.push({ t: line.slice(last) });

  return tokens.map((tok, i) =>
    tok.c ? (
      <span key={i} className={tok.c}>
        {tok.t}
      </span>
    ) : (
      <span key={i}>{tok.t}</span>
    )
  );
}
