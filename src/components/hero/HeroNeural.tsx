"use client";

/**
 * Decorative brain-shaped neural-network graph. Purely ornamental (aria-hidden).
 * Nodes gently pulse via the shared `hero-twinkle` animation.
 */

const NODES: { cx: number; cy: number; r: number; delay: string }[] = [
  { cx: 45, cy: 70, r: 3.5, delay: "0s" },
  { cx: 70, cy: 45, r: 3, delay: "0.4s" },
  { cx: 100, cy: 38, r: 4, delay: "0.8s" },
  { cx: 130, cy: 48, r: 3, delay: "1.2s" },
  { cx: 120, cy: 80, r: 3.5, delay: "0.2s" },
  { cx: 60, cy: 100, r: 3, delay: "1.6s" },
  { cx: 90, cy: 72, r: 4.5, delay: "0.6s" },
  { cx: 150, cy: 72, r: 3, delay: "1s" },
  { cx: 165, cy: 100, r: 3.5, delay: "0.3s" },
  { cx: 80, cy: 125, r: 3, delay: "1.4s" },
  { cx: 110, cy: 110, r: 4, delay: "0.9s" },
  { cx: 140, cy: 125, r: 3, delay: "0.5s" },
  { cx: 100, cy: 150, r: 3.5, delay: "1.1s" },
];

const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 7], [3, 4], [2, 6], [1, 5], [6, 4],
  [4, 10], [5, 9], [6, 10], [7, 8], [8, 11], [10, 11], [10, 12],
  [9, 12], [5, 6], [7, 4],
];

export function HeroNeural({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 210 190"
      fill="none"
      className={className}
    >
      <g stroke="url(#neural-line)" strokeWidth="1.1">
        {EDGES.map(([a, b], i) => (
          <line
            key={i}
            x1={NODES[a].cx}
            y1={NODES[a].cy}
            x2={NODES[b].cx}
            y2={NODES[b].cy}
          />
        ))}
      </g>
      {NODES.map((n, i) => (
        <circle
          key={i}
          className="hero-twinkle"
          style={{ ["--twinkle-delay" as string]: n.delay, ["--twinkle-duration" as string]: "3.6s" }}
          cx={n.cx}
          cy={n.cy}
          r={n.r}
          fill="url(#neural-node)"
        />
      ))}
      <defs>
        <linearGradient id="neural-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.5" />
        </linearGradient>
        <radialGradient id="neural-node">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#6366f1" />
        </radialGradient>
      </defs>
    </svg>
  );
}
