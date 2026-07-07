"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Bot, MessageCircle, RefreshCcw, Clock, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

interface Capability {
  icon: LucideIcon;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

const CAPABILITIES: Capability[] = [
  {
    icon: Bot,
    title: "Lead Qualification",
    description:
      "AI agents score and qualify every inbound lead the moment it arrives — no lead sits untouched waiting for a human.",
    stat: "<10s",
    statLabel: "Avg. response time",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp + Voice Response",
    description:
      "Official WhatsApp API and AI voice agents answer, qualify, and book meetings in your brand's voice, day or night.",
    stat: "24/7",
    statLabel: "Always responding",
  },
  {
    icon: RefreshCcw,
    title: "CRM Sync",
    description:
      "Every conversation, call, and conversion syncs automatically into your CRM — no manual data entry, ever.",
    stat: "0",
    statLabel: "Manual entries",
  },
  {
    icon: Clock,
    title: "24/7 Follow-Up",
    description:
      "Automated sequences re-engage cold leads on a schedule your sales team would never keep up manually.",
    stat: "3.4x",
    statLabel: "More follow-ups sent",
  },
];

function Step({
  capability,
  index,
  onActivate,
}: {
  capability: Capability;
  index: number;
  onActivate: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  return (
    <div ref={ref} className="flex min-h-[70vh] flex-col justify-center py-12">
      <span className="font-display text-sm text-orange">0{index + 1}</span>
      <h3 className="mt-3 text-display font-display font-semibold tracking-tight">
        {capability.title}
      </h3>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
        {capability.description}
      </p>
    </div>
  );
}

export function AIAutomationDeepDive() {
  const [active, setActive] = useState(0);
  const ActiveIcon = CAPABILITIES[active].icon;

  return (
    <section id="ai-automation" className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
          The Core Engine
        </span>
        <h2 className="mt-4 text-display font-display font-semibold tracking-tight">
          AI Automation, <span className="text-primary">end to end</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        <div>
          {CAPABILITIES.map((cap, i) => (
            <Step key={cap.title} capability={cap} index={i} onActivate={setActive} />
          ))}
        </div>

        <div className="hidden md:block">
          <div className="sticky top-32 h-[420px]">
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-border bg-surface p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{
                  background:
                    "radial-gradient(60% 60% at 30% 20%, rgba(56,189,248,0.14), transparent 70%), radial-gradient(50% 50% at 80% 80%, rgba(249,100,12,0.08), transparent 70%)",
                }}
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 flex h-full flex-col justify-between"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/5 text-primary">
                    <ActiveIcon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="font-display text-6xl font-semibold text-primary">
                      {CAPABILITIES[active].stat}
                    </p>
                    <p className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">
                      {CAPABILITIES[active].statLabel}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-8 left-10 right-10 z-10 flex gap-2">
                {CAPABILITIES.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                      i === active ? "bg-orange" : "bg-border-strong"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
