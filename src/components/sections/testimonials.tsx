"use client";

import { useState } from "react";
import { motion, type PanInfo } from "framer-motion";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Magnetic } from "@/components/ui/magnetic";
import { GelBlob } from "@/components/ui/gel-blob";

const TESTIMONIALS = [
  {
    quote:
      "Blue Chip Clicks plugged their AI automation into our sales funnel and our response time went from hours to seconds. Pipeline velocity has never been higher.",
    name: "M. Reyes",
    role: "Founder, DTC Skincare Brand",
  },
  {
    quote:
      "We tried three agencies before this one. The difference is they treat SEO and paid media as one system instead of two budgets fighting each other.",
    name: "J. Okafor",
    role: "VP Marketing, B2B SaaS",
  },
  {
    quote:
      "Our content calendar used to be chaos. Now it runs itself, and engagement is up across every platform we're on.",
    name: "L. Chen",
    role: "Head of Growth, Fintech Startup",
  },
  {
    quote:
      "The web rebuild alone paid for the entire engagement in six weeks. Conversion rate nearly doubled.",
    name: "A. Whitfield",
    role: "COO, Boutique Hospitality Group",
  },
  {
    quote:
      "The WhatsApp and voice agents feel like real team members. Leads get a response before they've even put their phone down.",
    name: "S. Patel",
    role: "Director of Ecommerce, Retail Brand",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

const SWIPE_THRESHOLD = 60;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;

  const go = (dir: 1 | -1) => {
    setIndex((prev) => (prev + dir + total) % total);
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD) go(1);
    else if (info.offset.x > SWIPE_THRESHOLD) go(-1);
  };

  return (
    <section id="testimonials" className="relative isolate overflow-hidden py-24 md:py-32">
      <GelBlob
        className="left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block"
        size={560}
        blur={95}
        opacity={0.22}
        colors={["#38bdf8", "#181b5e"]}
      />
      <Reveal className="mx-auto max-w-2xl px-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
          Client Voices
        </span>
        <h2 className="mt-4 text-display font-display font-semibold tracking-tight">
          Trusted by brands that move fast
        </h2>
      </Reveal>

      <div className="perspective-1000 relative mx-auto mt-16 h-[380px] max-w-2xl px-6">
        {TESTIMONIALS.map((t, i) => {
          const offset = (i - index + total) % total;
          const normalizedOffset = offset > total / 2 ? offset - total : offset;
          const isActive = normalizedOffset === 0;
          const depth = Math.abs(normalizedOffset);

          if (depth > 2) return null;

          return (
            <motion.figure
              key={t.name}
              drag={isActive ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={isActive ? handleDragEnd : undefined}
              animate={{
                x: normalizedOffset * 36,
                scale: 1 - depth * 0.08,
                rotateY: normalizedOffset * -6,
                opacity: depth > 1.5 ? 0 : 1 - depth * 0.35,
                zIndex: 10 - depth,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute inset-x-0 mx-auto flex h-[340px] w-full max-w-xl flex-col rounded-[2rem] border border-border bg-surface p-10 shadow-sm ${
                isActive ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
              }`}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Quote className="h-7 w-7 text-primary/50" strokeWidth={1.5} />
              <blockquote className="mt-6 flex-1 text-xl leading-relaxed text-foreground/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary-light to-accent text-xs font-semibold text-white">
                  {initials(t.name)}
                </span>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <Magnetic>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
        </Magnetic>
        <div className="flex items-center gap-2">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`focus-ring h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-primary" : "w-1.5 bg-border-strong"
              }`}
            />
          ))}
        </div>
        <Magnetic>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </Magnetic>
      </div>
    </section>
  );
}
