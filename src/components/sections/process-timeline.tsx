"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Rocket, ChartLine, TrendingUp, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";

gsap.registerPlugin(ScrollTrigger);

interface Step {
  icon: LucideIcon;
  number: string;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    icon: Search,
    number: "01",
    title: "Discover",
    description:
      "We audit your funnel, data, and market position to find the highest-leverage growth levers.",
  },
  {
    icon: Rocket,
    number: "02",
    title: "Deploy",
    description:
      "AI automations, campaigns, and creative go live across channels — built to compound, not cannibalize.",
  },
  {
    icon: ChartLine,
    number: "03",
    title: "Optimize",
    description: "Continuous testing and AI-driven insights sharpen every channel week over week.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Scale",
    description:
      "We double down on what compounds — turning early wins into category-leading growth.",
  },
];

function StepCard({ step }: { step: Step }) {
  return (
    <div className="process-card flex h-[420px] w-[85vw] shrink-0 flex-col justify-between rounded-[2rem] border border-border bg-surface p-10 sm:w-[420px]">
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-background text-primary">
          <step.icon className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span className="font-display text-sm text-muted-foreground">{step.number}</span>
      </div>
      <div>
        <h3 className="font-display text-3xl font-semibold">{step.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          {step.description}
        </p>
      </div>
    </div>
  );
}

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        const scrollDistance = track.scrollWidth - window.innerWidth + 96;

        const tween = gsap.to(track, {
          x: -scrollDistance,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${scrollDistance}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });

        return () => tween.scrollTrigger?.kill();
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:py-0"
    >
      <div className="mx-auto max-w-7xl px-6 md:pt-32">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
            The Process
          </span>
          <h2 className="mt-4 text-display font-display font-semibold tracking-tight">
            From audit to category leader
          </h2>
        </Reveal>
      </div>

      <div className="mt-12 overflow-x-auto pb-6 md:mt-16 md:overflow-visible md:pb-0">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 px-6 md:snap-none md:pl-6"
        >
          {STEPS.map((step) => (
            <div key={step.number} className="snap-center md:snap-align-none">
              <TiltCard radius="2rem" maxTilt={7}>
                <StepCard step={step} />
              </TiltCard>
            </div>
          ))}
          <div className="w-6 shrink-0 md:hidden" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
