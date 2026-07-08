"use client";

import { useId, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Point = [number, number];

function midpoint(a: Point, b: Point): Point {
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
}

/** Smooth closed blob outline through N points using quadratic curves. */
function pointsToPath(points: Point[]): string {
  const start = midpoint(points[points.length - 1], points[0]);
  let d = `M${start[0].toFixed(2)},${start[1].toFixed(2)} `;
  points.forEach((p, i) => {
    const next = points[(i + 1) % points.length];
    const mid = midpoint(p, next);
    d += `Q${p[0].toFixed(2)},${p[1].toFixed(2)} ${mid[0].toFixed(2)},${mid[1].toFixed(2)} `;
  });
  return d + "Z";
}

interface BlobOptions {
  points?: number;
  baseRadius?: number;
  variance?: number;
  cx?: number;
  cy?: number;
}

/** Procedurally generates an organic "gel" blob path from a seed — no external deps. */
export function generateBlobPath(seed: number, opts: BlobOptions = {}): string {
  const { points = 9, baseRadius = 70, variance = 0.24, cx = 100, cy = 100 } = opts;
  const pts: Point[] = [];
  for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const r =
      baseRadius * (1 + variance * Math.sin(seed + angle * 3) * Math.cos(seed * 1.6 + angle * 2));
    pts.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return pointsToPath(pts);
}

interface GelBlobProps {
  className?: string;
  colors?: [string, string];
  size?: number;
  blur?: number;
  duration?: number;
  opacity?: number;
}

/**
 * Ambient, decorative morphing "gel" blob — glossy gradient fill, soft glow,
 * and a specular highlight. Always non-interactive and sits behind content.
 */
export function GelBlob({
  className,
  colors = ["#38bdf8", "#181b5e"],
  size = 420,
  blur = 50,
  duration = 16,
  opacity = 0.5,
}: GelBlobProps) {
  const reduceMotion = useReducedMotion();
  const gradientId = useId();
  const paths = useMemo(
    () => [
      generateBlobPath(0.4),
      generateBlobPath(2.7),
      generateBlobPath(4.9),
      generateBlobPath(0.4),
    ],
    [],
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 ${className ?? ""}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 200 200" className="h-full w-full" style={{ filter: `blur(${blur}px)` }}>
        <defs>
          <radialGradient id={gradientId} cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor={colors[0]} stopOpacity={0.9} />
            <stop offset="100%" stopColor={colors[1]} stopOpacity={0.55} />
          </radialGradient>
        </defs>
        <motion.path
          fill={`url(#${gradientId})`}
          initial={{ d: paths[0] }}
          animate={reduceMotion ? { d: paths[0] } : { d: paths }}
          transition={
            reduceMotion
              ? undefined
              : { duration, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
          }
          style={{ opacity }}
        />
      </svg>
      <div
        className="absolute left-[18%] top-[14%] h-[26%] w-[30%] rounded-full bg-white/40"
        style={{ filter: "blur(14px)" }}
      />
    </div>
  );
}
