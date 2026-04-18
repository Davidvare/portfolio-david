"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "!@#$%&*()_+=-[]{}|;:,.<>/\\~`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

type Props = {
  text: string;
  className?: string;
  as?: "span" | "h1" | "h2" | "p";
  autoPlay?: boolean;
  speed?: number;
  resolveRate?: number;
};

export function ScrambleText({
  text,
  className = "",
  as = "span",
  autoPlay = false,
  speed = 28,
  resolveRate = 0.42,
}: Props) {
  const [display, setDisplay] = useState(text);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function scramble() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    let iteration = 0;
    intervalRef.current = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " " || ch === "\n") return ch;
            if (i < iteration) return text[i];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      if (iteration >= text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
      iteration += resolveRate;
    }, speed);
  }

  useEffect(() => {
    if (autoPlay) scramble();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const Tag = as;
  return (
    <Tag
      className={className}
      onMouseEnter={scramble}
      onFocus={scramble}
      tabIndex={0}
    >
      {display}
    </Tag>
  );
}
