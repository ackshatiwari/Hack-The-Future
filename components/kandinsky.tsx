"use client";

/**
 * Kandinsky canvas — the abstract shape language for the homepage.
 *
 * A small kit of flat, bold SVG primitives (circles, triangles, spikes,
 * crossing lines, checkerboards, zigzags, arcs, bursts) plus the machinery to
 * scatter them across a section as floating, gently drifting decor.
 *
 * Motion:
 *   • Each <Deco> carries a JS-driven parallax offset (--py) on an outer layer.
 *   • An inner layer runs a looping CSS animation (float / sway / spin …).
 *   • Both are disabled when the visitor prefers reduced motion.
 */

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/* Colors — reference the design tokens defined in globals.css                */
/* -------------------------------------------------------------------------- */

const C = {
  vermilion: "var(--color-vermilion)",
  vermilionDeep: "var(--color-vermilion-deep)",
  cobalt: "var(--color-cobalt)",
  cobaltDeep: "var(--color-cobalt-deep)",
  gold: "var(--color-gold)",
  teal: "var(--color-teal)",
  violet: "var(--color-violet)",
  rose: "var(--color-rose)",
  noir: "var(--color-noir)",
  chalk: "var(--color-chalk)",
  canvas: "var(--color-canvas)",
  canvas2: "var(--color-canvas-2)",
} as const;

/* -------------------------------------------------------------------------- */
/* Scroll parallax                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Shifts every [data-depth] descendant of `ref` as the container scrolls
 * through the viewport. Larger depth = more travel = reads as "closer".
 */
function useParallax(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>("[data-depth]"),
    );
    let frame = 0;

    const apply = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      // How far the section's top sits from the viewport top, normalized.
      const offset = rect.top;
      for (const node of nodes) {
        const depth = Number(node.dataset.depth) || 0;
        node.style.setProperty("--py", `${(-offset * depth).toFixed(1)}px`);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);
}

/**
 * Wrap decorative art so its shapes get scroll parallax. Give it
 * `pointer-events-none` and place it behind content.
 */
export function ShapeField({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useParallax(ref);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Deco — positions one shape and wires up its motion                          */
/* -------------------------------------------------------------------------- */

type Anim = "float" | "bob" | "sway" | "spin" | "spin-rev" | "pulse" | "none";

/**
 * Absolutely-positioned wrapper for a single shape.
 *  - `depth` drives scroll parallax (0 = fixed, ~0.14 = lively).
 *  - `anim` picks a looping idle animation.
 *  - position with Tailwind inset utilities via `className`.
 */
export function Deco({
  children,
  className = "",
  depth = 0,
  anim = "none",
  style,
}: {
  children: ReactNode;
  className?: string;
  depth?: number;
  anim?: Anim;
  style?: CSSProperties;
}) {
  const animClass = anim === "none" ? "" : `anim-${anim}`;
  return (
    <div
      data-depth={depth || undefined}
      className={`deco absolute ${className}`}
      style={style}
    >
      <div className={animClass}>{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Shape primitives                                                            */
/* -------------------------------------------------------------------------- */

type ShapeProps = { size?: number; className?: string };

/** Concentric rings — a nod to Kandinsky's "Several Circles". */
export function Rings({ size = 120, className }: ShapeProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
      <circle cx="60" cy="60" r="56" fill={C.cobalt} />
      <circle
        cx="60"
        cy="60"
        r="42"
        fill="none"
        stroke={C.chalk}
        strokeWidth="3"
        opacity="0.55"
      />
      <circle cx="60" cy="60" r="30" fill={C.vermilion} />
      <circle cx="60" cy="60" r="12" fill={C.gold} />
    </svg>
  );
}

/** A flat disc. */
export function Disc({
  size = 80,
  className,
  color = C.gold,
}: ShapeProps & { color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="48" fill={color} />
    </svg>
  );
}

/** A ring outline. */
export function Ring({
  size = 90,
  className,
  color = C.vermilion,
  weight = 9,
}: ShapeProps & { color?: string; weight?: number }) {
  const r = 50 - weight / 2 - 1;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={weight}
      />
    </svg>
  );
}

/** Equilateral-ish triangle, optionally outlined. */
export function Triangle({
  size = 110,
  className,
  color = C.gold,
  stroke,
}: ShapeProps & { color?: string; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
      <polygon
        points="50,7 95,90 5,90"
        fill={color}
        stroke={stroke}
        strokeWidth={stroke ? 5 : 0}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A long thin spike — the shapes that "poke out" across the screen. */
export function Spike({
  length = 260,
  width = 46,
  className,
  color = C.vermilion,
}: {
  length?: number;
  width?: number;
  className?: string;
  color?: string;
}) {
  return (
    <svg
      width={width}
      height={length}
      viewBox={`0 0 ${width} ${length}`}
      className={className}
    >
      <polygon
        points={`${width / 2},0 ${width},${length} 0,${length}`}
        fill={color}
      />
    </svg>
  );
}

/** Two crossed bars with a bright node — Kandinsky's tension lines. */
export function Cross({
  size = 130,
  className,
  color = C.noir,
  node = C.vermilion,
}: ShapeProps & { color?: string; node?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
      <g stroke={color} strokeWidth="4" strokeLinecap="round">
        <line x1="8" y1="30" x2="112" y2="86" />
        <line x1="24" y1="104" x2="98" y2="14" />
      </g>
      <circle cx="60" cy="58" r="11" fill={node} />
    </svg>
  );
}

/** A checkerboard patch — grid rhythm against the free shapes. */
export function Checker({
  size = 96,
  cells = 4,
  className,
  color = C.noir,
}: ShapeProps & { cells?: number; color?: string }) {
  const step = 100 / cells;
  const rects: ReactNode[] = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if ((r + c) % 2 === 0) {
        rects.push(
          <rect
            key={`${r}-${c}`}
            x={c * step}
            y={r * step}
            width={step}
            height={step}
            fill={color}
          />,
        );
      }
    }
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
      {rects}
    </svg>
  );
}

/** A lightning zigzag stroke. */
export function Zig({
  size = 120,
  className,
  color = C.cobalt,
}: ShapeProps & { color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
      <polyline
        points="8,20 40,44 20,58 62,84 44,60 80,44 56,30 92,10"
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Nested concentric arcs — a small rainbow band. */
export function Arcs({
  size = 140,
  className,
}: ShapeProps) {
  const bands = [
    { r: 46, color: C.vermilion },
    { r: 34, color: C.gold },
    { r: 22, color: C.cobalt },
  ];
  return (
    <svg width={size} height={size / 2} viewBox="0 0 100 52" className={className}>
      {bands.map((b) => (
        <path
          key={b.r}
          d={`M ${50 - b.r} 50 A ${b.r} ${b.r} 0 0 1 ${50 + b.r} 50`}
          fill="none"
          stroke={b.color}
          strokeWidth="8"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

/** A spiked burst / star. */
export function Burst({
  size = 120,
  spikes = 12,
  className,
  color = C.gold,
}: ShapeProps & { spikes?: number; color?: string }) {
  const cx = 50;
  const cy = 50;
  const outer = 48;
  const inner = 24;
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / spikes - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
      <polygon points={pts.join(" ")} fill={color} />
      <circle cx={cx} cy={cy} r="12" fill={C.noir} />
    </svg>
  );
}

/** A half disc / semicircle. */
export function HalfDisc({
  size = 100,
  className,
  color = C.cobalt,
}: ShapeProps & { color?: string }) {
  return (
    <svg width={size} height={size / 2} viewBox="0 0 100 50" className={className}>
      <path d="M0 50 A 50 50 0 0 1 100 50 Z" fill={color} />
    </svg>
  );
}

/** A rotated square / diamond. */
export function Diamond({
  size = 70,
  className,
  color = C.violet,
}: ShapeProps & { color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
      <polygon points="50,4 96,50 50,96 4,50" fill={color} />
    </svg>
  );
}

/** A loose scatter of dots. */
export function Dots({
  size = 110,
  className,
  color = C.noir,
}: ShapeProps & { color?: string }) {
  const rows = 4;
  const cols = 4;
  const gap = 100 / cols;
  const circles: ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      circles.push(
        <circle
          key={`${r}-${c}`}
          cx={gap / 2 + c * gap}
          cy={gap / 2 + r * gap}
          r="4.5"
          fill={color}
        />,
      );
    }
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
      {circles}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Brand mark — an abstract cluster used in the header and footer              */
/* -------------------------------------------------------------------------- */

export function Mark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label="Hack the Future"
      className="shrink-0"
    >
      <circle cx="17" cy="19" r="15" fill={C.cobalt} />
      <polygon points="30,6 46,40 14,40" fill={C.gold} />
      <circle cx="31" cy="27" r="9" fill={C.vermilion} />
      <g
        stroke={C.noir}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      >
        <path d="M6 40 L20 10" />
      </g>
      <circle cx="20" cy="10" r="3.2" fill={C.noir} />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Collage background — interlocking shape fields that fill the whole section  */
/* -------------------------------------------------------------------------- */

/** A bunting band: a solid strip overlaid with a row of triangles. */
function triBand(
  k: string,
  x: number,
  y: number,
  w: number,
  h: number,
  n: number,
  colA: string,
  colB: string,
  cls = "",
) {
  const step = w / n;
  const tris: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const cx = x + i * step;
    tris.push(
      <polygon
        key={`${k}t${i}`}
        points={`${cx},${y} ${cx + step},${y} ${cx + step / 2},${y + h}`}
        fill={i % 2 === 0 ? colA : colB}
      />,
    );
  }
  return (
    <g key={k} className={cls}>
      <rect x={x} y={y} width={w} height={h} fill={colB} opacity={0.35} />
      {tris}
    </g>
  );
}

/** A block of vertical stripes, optionally rotated about its own center. */
function stripes(
  k: string,
  x: number,
  y: number,
  w: number,
  h: number,
  n: number,
  colors: string[],
  rotate = 0,
) {
  const step = w / n;
  const bars: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    bars.push(
      <rect
        key={`${k}s${i}`}
        x={x + i * step}
        y={y}
        width={step}
        height={h}
        fill={colors[i % colors.length]}
      />,
    );
  }
  return (
    <g key={k} transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}>
      {bars}
    </g>
  );
}

/** A grid of dots. */
function dotField(
  k: string,
  x: number,
  y: number,
  cols: number,
  rows: number,
  gap: number,
  r: number,
  color: string,
) {
  const out: ReactNode[] = [];
  for (let c = 0; c < cols; c++) {
    for (let rr = 0; rr < rows; rr++) {
      out.push(
        <circle
          key={`${k}d${c}-${rr}`}
          cx={x + c * gap}
          cy={y + rr * gap}
          r={r}
          fill={color}
        />,
      );
    }
  }
  return <g key={k}>{out}</g>;
}

/** A checkerboard block. */
function checkerBlock(
  k: string,
  x: number,
  y: number,
  size: number,
  cells: number,
  color: string,
) {
  const step = size / cells;
  const out: ReactNode[] = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if ((r + c) % 2 === 0) {
        out.push(
          <rect
            key={`${k}c${r}-${c}`}
            x={x + c * step}
            y={y + r * step}
            width={step}
            height={step}
            fill={color}
          />,
        );
      }
    }
  }
  return <g key={k}>{out}</g>;
}

/** Concentric filled/stroked rings. */
function concentric(
  k: string,
  cx: number,
  cy: number,
  specs: { r: number; color: string; stroke?: boolean; w?: number }[],
  cls = "",
) {
  return (
    <g key={k} className={cls}>
      {specs.map((s, i) =>
        s.stroke ? (
          <circle
            key={`${k}r${i}`}
            cx={cx}
            cy={cy}
            r={s.r}
            fill="none"
            stroke={s.color}
            strokeWidth={s.w ?? 6}
          />
        ) : (
          <circle key={`${k}r${i}`} cx={cx} cy={cy} r={s.r} fill={s.color} />
        ),
      )}
    </g>
  );
}

export type CollageVariant =
  | "signal"
  | "prism"
  | "mosaic"
  | "wave"
  | "scatter";

/** Stroked concentric arcs (a rainbow band) at (cx, cy). */
function arcBand(
  k: string,
  cx: number,
  cy: number,
  radii: { r: number; color: string; w?: number }[],
  cls = "",
) {
  return (
    <g key={k} className={cls}>
      {radii.map((b, i) => (
        <path
          key={`${k}a${i}`}
          d={`M ${cx - b.r} ${cy} A ${b.r} ${b.r} 0 0 1 ${cx + b.r} ${cy}`}
          fill="none"
          stroke={b.color}
          strokeWidth={b.w ?? 12}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

/**
 * The five collage compositions. Each shares the palette but arranges a
 * different mix of motifs so no two pages read the same.
 */
function collageBody(variant: CollageVariant, dark: boolean, soft: string) {
  const ink = dark ? C.gold : C.noir;

  switch (variant) {
    /* --- prism: triangles, wedges, diamonds — sharp and angular --- */
    case "prism":
      return (
        <>
          <polygon points="0,0 660,0 0,560" fill={C.gold} opacity={0.16} />
          <polygon points="1200,240 1200,800 460,800" fill={C.cobalt} opacity={0.14} />
          <polygon points="1200,0 1200,320 760,0" fill={C.vermilion} opacity={0.12} />
          {!dark && <rect x="0" y="0" width="1200" height="800" fill={soft} opacity={0.12} />}

          {/* big triangles top-right */}
          <polygon className="svg-float" points="1050,16 1188,250 912,250" fill={C.vermilion} />
          <polygon points="1010,250 1120,470 900,470" fill={C.gold} />
          {/* diamond cluster right-mid */}
          <polygon className="svg-sway" points="1120,430 1170,490 1120,550 1070,490" fill={C.teal} />
          <polygon className="svg-pulse" points="1050,560 1092,610 1050,660 1008,610" fill={C.rose} />
          {/* spikes poking from the left edge */}
          <polygon points="0,300 230,342 0,384" fill={C.teal} />
          <polygon points="0,440 205,486 0,532" fill={C.vermilion} />
          {/* bottom bunting */}
          {triBand("pb", 150, 742, 520, 58, 9, C.cobalt, C.gold, "svg-sway")}
          {/* small accents, edges only */}
          {concentric(
            "pr",
            150,
            120,
            [
              { r: 60, color: C.cobalt },
              { r: 30, color: C.gold },
            ],
            "svg-pulse",
          )}
          <polygon points="700,70 754,180 646,180" fill={C.teal} />
          <polygon points="560,720 610,800 510,800" fill={C.violet} />
          <polyline
            points="1140,150 1180,190 1150,220 1190,270"
            fill="none"
            stroke={ink}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );

    /* --- mosaic: checkers, stripes, dots — structured and rectilinear --- */
    case "mosaic":
      return (
        <>
          <rect x="820" y="0" width="380" height="800" fill={C.gold} opacity={0.14} />
          <rect x="0" y="0" width="1200" height="150" fill={C.cobalt} opacity={0.1} />
          <rect x="0" y="560" width="520" height="240" fill={C.teal} opacity={0.14} />
          {!dark && <rect x="0" y="0" width="1200" height="800" fill={soft} opacity={0.12} />}

          {checkerBlock("m1", 980, 560, 200, 6, ink)}
          {checkerBlock("m2", 40, 40, 120, 4, C.vermilion)}
          {stripes("m3", 900, 40, 260, 150, 7, [C.vermilion, C.gold], 0)}
          {stripes("m4", 1000, 300, 180, 150, 5, [C.cobalt, C.teal], 0)}
          {dotField("m5", 120, 700, 10, 2, 42, 7, ink)}
          {dotField("m6", 1020, 120, 4, 4, 34, 6, C.chalk)}
          <circle className="svg-pulse" cx="1090" cy="710" r="66" fill={C.cobalt} />
          <circle className="svg-pulse" cx="180" cy="180" r="48" fill={C.rose} />
          <rect className="svg-spin" x="600" y="30" width="60" height="60" fill={C.violet} />
          <line x1="700" y1="0" x2="700" y2="800" stroke={ink} strokeWidth="4" opacity="0.5" />
        </>
      );

    /* --- wave: arcs, half-discs, zigzags — flowing and curved --- */
    case "wave":
      return (
        <>
          <circle cx="1080" cy="120" r="330" fill={C.teal} opacity={0.14} />
          <circle cx="140" cy="770" r="330" fill={C.gold} opacity={0.14} />
          <polygon points="0,300 1200,180 1200,320 0,440" fill={C.vermilion} opacity={0.1} />
          {!dark && <rect x="0" y="0" width="1200" height="800" fill={soft} opacity={0.12} />}

          {arcBand(
            "w1",
            210,
            150,
            [
              { r: 128, color: C.vermilion },
              { r: 96, color: C.gold },
              { r: 64, color: C.cobalt },
            ],
            "svg-sway",
          )}
          {/* half-disc hanging from the top */}
          <path className="svg-float" d="M540 0 A 120 120 0 0 1 780 0 Z" fill={C.cobalt} />
          {/* half-disc rising from bottom-right */}
          <path d="M980 800 A 130 130 0 0 1 1240 800 Z" fill={C.rose} />
          {concentric(
            "w2",
            1120,
            700,
            [
              { r: 120, color: C.gold },
              { r: 86, color: C.chalk, stroke: true, w: 8 },
              { r: 54, color: C.vermilion },
            ],
            "svg-pulse",
          )}
          <polyline
            points="60,470 180,540 120,600 260,660 200,720 360,780"
            fill="none"
            stroke={ink}
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {dotField("w3", 700, 100, 6, 2, 40, 6, ink)}
          {/* spiked sun */}
          {(() => {
            const cx = 640;
            const cy = 720;
            const pts: string[] = [];
            for (let i = 0; i < 20; i++) {
              const r = i % 2 === 0 ? 52 : 26;
              const a = (Math.PI * i) / 10 - Math.PI / 2;
              pts.push(
                `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`,
              );
            }
            return (
              <polygon className="svg-spin" points={pts.join(" ")} fill={C.teal} />
            );
          })()}
        </>
      );

    /* --- scatter: airy confetti of small mixed shapes --- */
    case "scatter":
      return (
        <>
          <polygon points="1200,0 1200,420 760,0" fill={C.gold} opacity={0.13} />
          <circle cx="120" cy="720" r="240" fill={C.cobalt} opacity={0.12} />
          {!dark && <rect x="0" y="0" width="1200" height="800" fill={soft} opacity={0.1} />}

          <circle cx="140" cy="120" r="40" fill={C.vermilion} />
          <circle cx="140" cy="120" r="17" fill={C.gold} />
          <polygon className="svg-sway" points="360,70 410,160 310,160" fill={C.teal} />
          <polygon className="svg-float" points="1080,120 1122,170 1080,220 1038,170" fill={C.violet} />
          <circle cx="1150" cy="330" r="30" fill={C.rose} />
          <circle cx="1150" cy="330" r="13" fill={C.chalk} />
          {concentric(
            "s1",
            1070,
            560,
            [
              { r: 64, color: C.cobalt },
              { r: 40, color: C.chalk, stroke: true, w: 6 },
              { r: 20, color: C.gold },
            ],
            "svg-pulse",
          )}
          <polygon points="70,430 132,430 101,486" fill={C.gold} />
          {checkerBlock("s2", 500, 700, 84, 3, ink)}
          <g stroke={ink} strokeWidth="7" strokeLinecap="round">
            <line x1="250" y1="560" x2="330" y2="620" />
            <line x1="330" y1="560" x2="250" y2="620" />
          </g>
          <circle cx="292" cy="590" r="9" fill={C.vermilion} />
          {triBand("s3", 760, 720, 260, 52, 5, C.vermilion, C.cobalt, "svg-sway")}
          <circle className="svg-pulse" cx="900" cy="420" r="22" fill={C.gold} />
          <polygon points="640,120 690,210 590,210" fill={C.rose} />
          <circle cx="480" cy="200" r="16" fill={C.cobalt} />
        </>
      );

    /* --- signal (default): the original homepage composition --- */
    default:
      return (
        <>
          <polygon points="720,0 1200,0 1200,800 540,800" fill={C.gold} opacity={0.16} />
          <polygon points="0,520 520,800 0,800" fill={C.teal} opacity={dark ? 0.22 : 0.14} />
          <polygon points="0,0 1200,0 1200,150 0,240" fill={C.cobalt} opacity={dark ? 0.24 : 0.1} />
          <polygon points="880,300 1200,180 1200,620" fill={C.vermilion} opacity={dark ? 0.2 : 0.12} />
          {!dark && <rect x="0" y="0" width="1200" height="800" fill={soft} opacity={0.15} />}

          {concentric(
            "rings",
            1055,
            150,
            [
              { r: 118, color: C.cobalt },
              { r: 86, color: C.chalk, stroke: true, w: 7 },
              { r: 64, color: C.vermilion },
              { r: 30, color: C.gold },
            ],
            "svg-pulse",
          )}
          {triBand("bunt", 590, -8, 470, 66, 9, C.gold, C.vermilion, "svg-sway")}
          {stripes("stripe", 1000, 330, 210, 250, 6, [C.vermilion, C.gold], -14)}
          <polygon points="1200,300 980,360 1200,410" fill={C.cobalt} />
          <polygon points="1200,470 1010,520 1200,560" fill={C.teal} />
          {concentric("disc", 1170, 770, [
            { r: 210, color: C.cobalt },
            { r: 150, color: C.chalk, stroke: true, w: 8 },
            { r: 96, color: C.rose },
          ])}
          {dotField("dots", 300, 700, 8, 3, 40, 6, ink)}
          {checkerBlock("check", 40, 628, 150, 5, ink)}
          <polygon className="svg-sway" points="250,800 360,600 470,800" fill={C.violet} />
          <polygon points="470,800 560,660 650,800" fill={C.gold} />
          <circle cx="150" cy="90" r="46" fill={C.vermilion} />
          <circle cx="150" cy="90" r="20" fill={C.gold} />
          <polygon className="svg-float" points="560,60 620,180 500,180" fill={C.teal} />
          <polyline
            points="180,360 250,410 205,450 300,520"
            fill="none"
            stroke={dark ? C.gold : C.cobalt}
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M40 300 A 70 70 0 0 1 180 300 Z" fill={C.gold} opacity="0.9" />
        </>
      );
  }
}

/**
 * Full-bleed collage. Large soft color fields fill the whole frame so no plain
 * ground shows, then bold motif clusters pile up along the edges and blend
 * where they overlap. `variant` swaps the whole composition so each page gets
 * its own look; `tone` switches to the dark noir ground; `mirror` flips it.
 */
export function Collage({
  variant = "signal",
  tone = "light",
  mirror = false,
  className = "",
}: {
  variant?: CollageVariant;
  tone?: "light" | "dark";
  mirror?: boolean;
  className?: string;
}) {
  const dark = tone === "dark";
  const ground = dark ? C.noir : C.canvas;
  const soft = dark ? "#2b251d" : C.canvas2;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={mirror ? { transform: "scaleX(-1)" } : undefined}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect x="0" y="0" width="1200" height="800" fill={ground} />
        {collageBody(variant, dark, soft)}
      </svg>
    </div>
  );
}

/**
 * A light layer of floating, parallaxing shapes placed at the edges of a
 * section — the moving foreground counterpart to the static Collage. `seed`
 * picks one of five arrangements so sections don't repeat.
 */
export function Drift({ seed = 0 }: { seed?: number }) {
  const s = ((seed % 5) + 5) % 5;

  const layouts = [
    <ShapeField key="d0">
      <Deco className="right-[4%] top-[10%]" depth={0.16} anim="spin">
        <Ring size={70} color={C.gold} weight={9} />
      </Deco>
      <Deco className="left-[3%] bottom-[12%]" depth={0.1} anim="float">
        <Triangle size={70} color={C.vermilion} />
      </Deco>
      <Deco className="right-[10%] bottom-[16%]" depth={0.2} anim="pulse">
        <Disc size={26} color={C.cobalt} />
      </Deco>
      <Deco className="left-[7%] top-[16%]" depth={0.13} anim="sway">
        <Diamond size={44} color={C.teal} />
      </Deco>
    </ShapeField>,
    <ShapeField key="d1">
      <Deco className="left-[4%] top-[12%]" depth={0.14} anim="spin">
        <Burst size={66} color={C.gold} spikes={12} />
      </Deco>
      <Deco className="right-[5%] bottom-[10%]" depth={0.1} anim="sway">
        <Rings size={84} />
      </Deco>
      <Deco className="left-[9%] bottom-[18%]" depth={0.18} anim="bob">
        <Zig size={64} color={C.cobalt} />
      </Deco>
      <Deco className="right-[12%] top-[14%]" depth={0.2} anim="pulse">
        <Disc size={22} color={C.vermilion} />
      </Deco>
    </ShapeField>,
    <ShapeField key="d2">
      <Deco className="right-[6%] top-[12%]" depth={0.15} anim="float">
        <Diamond size={52} color={C.gold} />
      </Deco>
      <Deco className="left-[4%] bottom-[14%]" depth={0.1} anim="sway">
        <Cross size={80} node={C.vermilion} />
      </Deco>
      <Deco className="right-[9%] bottom-[18%]" depth={0.2} anim="pulse">
        <Disc size={24} color={C.teal} />
      </Deco>
      <Deco className="left-[8%] top-[16%]" depth={0.13} anim="bob">
        <HalfDisc size={58} color={C.cobalt} />
      </Deco>
    </ShapeField>,
    <ShapeField key="d3">
      <Deco className="left-[4%] top-[14%]" depth={0.14} anim="spin-rev">
        <Ring size={64} color={C.vermilion} weight={8} />
      </Deco>
      <Deco className="right-[5%] bottom-[12%]" depth={0.1} anim="sway">
        <Triangle size={72} color={C.cobalt} />
      </Deco>
      <Deco className="right-[10%] top-[14%]" depth={0.18} anim="float">
        <Zig size={60} color={C.gold} />
      </Deco>
      <Deco className="left-[9%] bottom-[18%]" depth={0.2} anim="pulse">
        <Disc size={24} color={C.rose} />
      </Deco>
    </ShapeField>,
    <ShapeField key="d4">
      <Deco className="right-[5%] top-[12%]" depth={0.13} anim="spin">
        <Rings size={80} />
      </Deco>
      <Deco className="left-[4%] bottom-[12%]" depth={0.11} anim="sway">
        <Burst size={64} color={C.teal} spikes={10} />
      </Deco>
      <Deco className="left-[10%] top-[18%]" depth={0.18} anim="float">
        <Diamond size={40} color={C.gold} />
      </Deco>
      <Deco className="right-[9%] bottom-[16%]" depth={0.2} anim="pulse">
        <Disc size={24} color={C.vermilion} />
      </Deco>
    </ShapeField>,
  ];

  return layouts[s];
}

/* -------------------------------------------------------------------------- */
/* Compositions                                                                */
/* -------------------------------------------------------------------------- */

/** The full backdrop for the hero — shapes scattered edge to edge. */
export function HeroArt() {
  return (
    <ShapeField>
      {/* big anchor pieces */}
      <Deco className="-left-16 top-8 sm:left-8 sm:top-10" depth={0.05} anim="sway">
        <Rings size={168} />
      </Deco>
      <Deco className="right-[6%] top-[6%]" depth={0.12} anim="spin">
        <Burst size={128} color={C.gold} spikes={14} />
      </Deco>
      <Deco className="right-[18%] bottom-[10%]" depth={0.08} anim="float">
        <Triangle size={120} color={C.vermilion} />
      </Deco>

      {/* spikes poking in from the edges */}
      <Deco
        className="right-[2%] top-[30%]"
        depth={0.16}
        anim="bob"
        style={{ transform: "translate3d(0,var(--py,0),0) rotate(28deg)" }}
      >
        <Spike length={280} width={44} color={C.cobalt} />
      </Deco>
      <Deco
        className="left-[24%] -top-6"
        depth={0.1}
        style={{ transform: "translate3d(0,var(--py,0),0) rotate(-18deg)" }}
      >
        <Spike length={200} width={34} color={C.teal} />
      </Deco>

      {/* mid-size accents */}
      <Deco className="left-[40%] top-[16%]" depth={0.14} anim="float">
        <Diamond size={62} color={C.violet} />
      </Deco>
      <Deco className="left-[8%] bottom-[14%]" depth={0.07} anim="sway">
        <Cross size={128} />
      </Deco>
      <Deco className="right-[30%] top-[2%]" depth={0.11} anim="bob">
        <Zig size={112} color={C.cobalt} />
      </Deco>
      <Deco className="right-[8%] bottom-[26%]" depth={0.06}>
        <Checker size={80} cells={4} />
      </Deco>

      {/* small confetti */}
      <Deco className="left-[52%] bottom-[8%]" depth={0.18} anim="pulse">
        <Disc size={30} color={C.rose} />
      </Deco>
      <Deco className="left-[18%] top-[44%]" depth={0.2} anim="pulse">
        <Disc size={20} color={C.gold} />
      </Deco>
      <Deco className="right-[42%] bottom-[30%]" depth={0.15}>
        <Ring size={54} color={C.vermilion} weight={8} />
      </Deco>
    </ShapeField>
  );
}

/** A lighter scatter for interior bands. `variant` shifts the palette/mix. */
export function BandArt({
  variant = "a",
}: {
  variant?: "a" | "b" | "c";
}) {
  if (variant === "b") {
    return (
      <ShapeField>
        <Deco className="right-[4%] top-[8%]" depth={0.1} anim="spin-rev">
          <Ring size={92} color={C.gold} weight={9} />
        </Deco>
        <Deco className="left-[3%] bottom-[6%]" depth={0.07} anim="float">
          <Triangle size={92} color={C.cobalt} />
        </Deco>
        <Deco className="right-[16%] bottom-[16%]" depth={0.14} anim="pulse">
          <Disc size={26} color={C.vermilion} />
        </Deco>
        <Deco className="left-[46%] top-[10%]" depth={0.12}>
          <Dots size={90} color={C.noir} />
        </Deco>
      </ShapeField>
    );
  }
  if (variant === "c") {
    return (
      <ShapeField>
        <Deco className="left-[6%] top-[12%]" depth={0.08} anim="sway">
          <Arcs size={140} />
        </Deco>
        <Deco className="right-[8%] top-[20%]" depth={0.13} anim="float">
          <Diamond size={58} color={C.gold} />
        </Deco>
        <Deco className="right-[30%] bottom-[10%]" depth={0.1} anim="spin">
          <Burst size={78} color={C.teal} spikes={10} />
        </Deco>
      </ShapeField>
    );
  }
  return (
    <ShapeField>
      <Deco className="left-[4%] top-[14%]" depth={0.09} anim="spin">
        <Burst size={84} color={C.gold} spikes={12} />
      </Deco>
      <Deco className="right-[6%] bottom-[12%]" depth={0.12} anim="sway">
        <Cross size={104} node={C.cobalt} />
      </Deco>
      <Deco className="right-[24%] top-[10%]" depth={0.16} anim="pulse">
        <Disc size={24} color={C.vermilion} />
      </Deco>
      <Deco className="left-[40%] bottom-[8%]" depth={0.1} anim="float">
        <HalfDisc size={72} color={C.cobalt} />
      </Deco>
    </ShapeField>
  );
}
