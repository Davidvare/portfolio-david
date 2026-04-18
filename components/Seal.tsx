"use client";

type Props = {
  size?: number;
  className?: string;
};

const TEXT =
  "· CLASIFICADO · DV·2026 · ARGENTINA · GMT-3 · BLUE TEAM · ";

export function Seal({ size = 96, className = "" }: Props) {
  const half = size / 2;
  const outerR = half - 2;
  const textR = outerR - 8;
  const innerR = textR - 10;
  const pathId = `seal-path-${size}`;

  return (
    <span
      className={`relative inline-grid shrink-0 place-items-center align-middle ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      {/* rotating text ring */}
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 h-full w-full text-text-dim"
        style={{
          animation: "seal-rotate 34s linear infinite",
          transformOrigin: "50% 50%",
        }}
      >
        <defs>
          <path
            id={pathId}
            d={`M ${half - textR},${half} a ${textR},${textR} 0 1,1 ${textR * 2},0 a ${textR},${textR} 0 1,1 ${-(textR * 2)},0`}
          />
        </defs>
        <text
          fill="currentColor"
          style={{
            fontFamily: "var(--font-mono), ui-monospace, monospace",
            fontSize: size * 0.105,
            letterSpacing: "0.22em",
          }}
        >
          <textPath href={`#${pathId}`} startOffset="0">
            {TEXT.repeat(2)}
          </textPath>
        </text>
      </svg>

      {/* static frame */}
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx={half}
          cy={half}
          r={outerR}
          fill="none"
          className="stroke-border-strong"
          strokeWidth={1}
        />
        <circle
          cx={half}
          cy={half}
          r={innerR}
          fill="none"
          className="stroke-border"
          strokeWidth={1}
          strokeDasharray="1 3"
          opacity={0.75}
        />
        {/* cardinal ticks */}
        <g className="stroke-text" strokeWidth={1}>
          <line x1={half} y1={half - outerR} x2={half} y2={half - outerR + 5} />
          <line x1={half + outerR} y1={half} x2={half + outerR - 5} y2={half} />
          <line x1={half} y1={half + outerR} x2={half} y2={half + outerR - 5} />
          <line x1={half - outerR} y1={half} x2={half - outerR + 5} y2={half} />
        </g>
      </svg>

      {/* center monogram */}
      <span className="relative flex flex-col items-center justify-center leading-none">
        <span
          className="font-display italic text-text"
          style={{ fontSize: size * 0.3, lineHeight: 1 }}
        >
          DV
        </span>
        <span
          className="mt-1 font-mono uppercase tracking-[0.22em] text-muted"
          style={{ fontSize: size * 0.085 }}
        >
          01
        </span>
      </span>
    </span>
  );
}
