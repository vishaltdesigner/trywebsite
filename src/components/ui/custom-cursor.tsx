"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";

const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, textarea, [data-cursor-hover]";

function emptySubscribe() {
  return () => {};
}

function getCursorEnabledSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getCursorEnabledServerSnapshot() {
  return false;
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const enabled = useSyncExternalStore(
    emptySubscribe,
    getCursorEnabledSnapshot,
    getCursorEnabledServerSnapshot,
  );

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("cursor-none-active");
    return () => document.body.classList.remove("cursor-none-active");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!dot || !ring) return;

    const ringX = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const labelX = labelEl
      ? gsap.quickTo(labelEl, "x", { duration: 0.35, ease: "power3.out" })
      : null;
    const labelY = labelEl
      ? gsap.quickTo(labelEl, "y", { duration: 0.35, ease: "power3.out" })
      : null;

    const handleMove = (e: MouseEvent) => {
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
      labelX?.(e.clientX);
      labelY?.(e.clientY);
    };

    const handleOver = (e: MouseEvent) => {
      const target = (e.target as Element)?.closest?.(INTERACTIVE_SELECTOR);
      if (target) {
        setHovering(true);
        setLabel(target.getAttribute("data-cursor-text"));
      }
    };
    const handleOut = (e: MouseEvent) => {
      if ((e.target as Element)?.closest?.(INTERACTIVE_SELECTOR)) {
        setHovering(false);
        setLabel(null);
      }
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-white/10 transition-[width,height,opacity] duration-300 ease-out"
        style={{
          width: hovering ? 60 : 30,
          height: hovering ? 60 : 30,
          opacity: label ? 0 : 1,
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-opacity duration-200"
        style={{ opacity: hovering || label ? 0 : 1 }}
      />
      <div
        ref={labelRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
      >
        <AnimatePresence>
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5, borderRadius: "50%" }}
              animate={{ opacity: 1, scale: 1, borderRadius: "999px" }}
              exit={{ opacity: 0, scale: 0.5, borderRadius: "50%" }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center whitespace-nowrap bg-foreground px-4 py-2 text-xs font-semibold uppercase tracking-wide text-background shadow-lg"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
