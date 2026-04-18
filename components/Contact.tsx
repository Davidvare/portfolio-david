"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Mail, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { profile } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
    (e.currentTarget as HTMLFormElement).reset();
  }

  return (
    <section id="contacto" className="border-b border-border bg-surface/30">
      <div className="mx-auto max-w-[1360px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeader
          index="06"
          title="Establecer contacto"
          kicker="canal seguro · abierto"
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          {/* left — form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="md:col-span-7"
          >
            <div className="border border-border bg-bg">
              <div className="flex items-center justify-between border-b border-border px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                <span>formulario · cifrado en tránsito</span>
                <span className="text-accent">● listo</span>
              </div>
              <div className="space-y-0 divide-y divide-border px-5">
                <Field
                  label="nombre"
                  id="nombre"
                  name="nombre"
                  type="text"
                  placeholder="cómo te llamás"
                  required
                />
                <Field
                  label="correo"
                  id="correo"
                  name="correo"
                  type="email"
                  placeholder="tu@correo.com"
                  required
                />
                <FieldTextArea
                  label="mensaje"
                  id="mensaje"
                  name="mensaje"
                  placeholder="contame qué buscás, en qué trabajás, o sólo saludá"
                  required
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {submitted ? (
                    <span className="text-accent">● mensaje registrado (ui demo)</span>
                  ) : (
                    "respondo en < 48h"
                  )}
                </p>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 border border-accent px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text transition-all hover:bg-accent hover:text-bg"
                >
                  enviar transmisión
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            </div>
          </motion.form>

          {/* right — direct channels */}
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-5"
          >
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              canales directos
            </p>
            <ul className="space-y-px bg-border">
              <Channel
                icon={<Mail size={16} />}
                label="correo"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <Channel
                icon={<GithubIcon size={16} />}
                label="github"
                value={`@${profile.githubUser}`}
                href={profile.github}
              />
              <Channel
                icon={<LinkedinIcon size={16} />}
                label="linkedin"
                value="david-varela"
                href={profile.linkedin}
              />
            </ul>

            <div className="mt-10 border border-border bg-bg p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                ubicación
              </p>
              <p className="mt-2 font-display text-3xl leading-[1] text-text">
                Argentina
              </p>
              <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.14em] text-text-dim">
                {profile.timezone} · disponible remoto
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

function Field(props: {
  label: string;
  id: string;
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={props.id} className="block py-4">
      <span className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
        <span>→ {props.label}</span>
        {props.required ? (
          <span className="text-muted">obligatorio</span>
        ) : null}
      </span>
      <input
        id={props.id}
        name={props.name}
        type={props.type}
        placeholder={props.placeholder}
        required={props.required}
        className="w-full border-b border-transparent pb-1 font-display text-2xl text-text placeholder:font-display placeholder:text-muted focus:border-accent"
      />
    </label>
  );
}

function FieldTextArea(props: {
  label: string;
  id: string;
  name: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={props.id} className="block py-4">
      <span className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
        <span>→ {props.label}</span>
        {props.required ? (
          <span className="text-muted">obligatorio</span>
        ) : null}
      </span>
      <textarea
        id={props.id}
        name={props.name}
        rows={4}
        placeholder={props.placeholder}
        required={props.required}
        className="w-full resize-none border-b border-transparent pb-1 font-mono text-[14px] leading-relaxed text-text placeholder:font-mono placeholder:text-muted focus:border-accent"
      />
    </label>
  );
}

function Channel({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <li>
      <a
        href={href}
        target={href.startsWith("mailto:") ? undefined : "_blank"}
        rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
        className="group flex items-center justify-between gap-4 bg-bg p-5 transition-colors hover:bg-elevated"
      >
        <div className="flex items-center gap-4">
          <span className="text-text-dim transition-colors group-hover:text-accent">
            {icon}
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              {label}
            </p>
            <p className="mt-1 font-display text-xl text-text md:text-2xl">
              {value}
            </p>
          </div>
        </div>
        <ArrowUpRight
          size={16}
          className="text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </a>
    </li>
  );
}
