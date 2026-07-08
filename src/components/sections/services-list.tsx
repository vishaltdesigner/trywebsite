"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import {
  Bot,
  Mic,
  MessageCircle,
  CodeXml,
  Palette,
  Stamp,
  Search,
  Target,
  Megaphone,
  Share2,
  Database,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { GelBlob, generateBlobPath } from "@/components/ui/gel-blob";

interface Service {
  icon: LucideIcon;
  name: string;
  description: string;
  category: string;
  gradient: string;
  featured?: boolean;
}

const SERVICES: Service[] = [
  {
    icon: Bot,
    name: "AI Automation",
    description: "Automated workflows that qualify leads and keep pipelines moving 24/7.",
    category: "AI & Automation",
    gradient: "linear-gradient(140deg, #181b5e, #38bdf8)",
    featured: true,
  },
  {
    icon: Mic,
    name: "AI Voice Agents",
    description: "Human-sounding voice agents that answer and book calls around the clock.",
    category: "AI & Automation",
    gradient: "linear-gradient(140deg, #2447a8, #7dd3fc)",
    featured: true,
  },
  {
    icon: MessageCircle,
    name: "WhatsApp API",
    description: "Official WhatsApp Business API integrations for automated conversations.",
    category: "AI & Automation",
    gradient: "linear-gradient(140deg, #181b5e, #f9640c)",
    featured: true,
  },
  {
    icon: CodeXml,
    name: "Website Development",
    description: "Fast, conversion-engineered websites built for speed and scale.",
    category: "Design & Build",
    gradient: "linear-gradient(140deg, #0d0d0f, #38bdf8)",
  },
  {
    icon: Palette,
    name: "UI UX Design",
    description: "Interfaces designed to convert — researched, tested, built for real users.",
    category: "Design & Build",
    gradient: "linear-gradient(140deg, #f9640c, #ffedd9)",
  },
  {
    icon: Stamp,
    name: "Branding",
    description: "Identity systems that make premium brands instantly recognizable.",
    category: "Design & Build",
    gradient: "linear-gradient(140deg, #181b5e, #2447a8)",
  },
  {
    icon: Search,
    name: "SEO",
    description: "Technical audits and authority building that compound organic traffic.",
    category: "Performance Marketing",
    gradient: "linear-gradient(140deg, #0d0d0f, #7dd3fc)",
  },
  {
    icon: Target,
    name: "Google Ads",
    description: "AI-optimized bidding that cuts CAC across Search, Shopping, and YouTube.",
    category: "Performance Marketing",
    gradient: "linear-gradient(140deg, #f9640c, #181b5e)",
  },
  {
    icon: Megaphone,
    name: "Meta Ads",
    description: "Full-funnel campaigns engineered for scale across Facebook and Instagram.",
    category: "Performance Marketing",
    gradient: "linear-gradient(140deg, #2447a8, #f9640c)",
  },
  {
    icon: Share2,
    name: "Social Media Marketing",
    description: "Always-on content calendars that build audiences worth having.",
    category: "Growth & Operations",
    gradient: "linear-gradient(140deg, #0d0d0f, #f9640c)",
  },
  {
    icon: Database,
    name: "Odoo ERP",
    description: "End-to-end Odoo implementation unifying sales, inventory, and finance.",
    category: "Growth & Operations",
    gradient: "linear-gradient(140deg, #38bdf8, #181b5e)",
  },
];

function ServiceRow({ service, index }: { service: Service; index: number }) {
  return (
    <a
      href="#contact"
      data-cursor-hover
      data-cursor-text="Enquire"
      className="group focus-ring block border-b border-border py-6 md:py-8"
    >
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-5 md:gap-8">
          <span className="font-display text-sm text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3
            className={`font-display font-semibold tracking-tight transition-colors group-hover:text-primary ${
              service.featured ? "text-3xl md:text-5xl" : "text-2xl md:text-4xl"
            }`}
          >
            {service.name}
          </h3>
          {service.featured && (
            <span className="hidden rounded-full bg-orange-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-orange sm:inline-block">
              Flagship
            </span>
          )}
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-strong text-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-foreground group-hover:text-background">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-2 max-w-lg pl-0 text-sm text-muted-foreground md:pl-[3.25rem] md:text-base">
        {service.description}
      </p>
    </a>
  );
}

function ServiceRowMotion({
  service,
  index,
  onHover,
}: {
  service: Service;
  index: number;
  onHover: (service: Service) => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.35, 1, 0.35]);

  return (
    <motion.div
      ref={rowRef}
      style={{ opacity }}
      initial={{ y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.04, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => onHover(service)}
    >
      <ServiceRow service={service} index={index} />
    </motion.div>
  );
}

export function ServicesList() {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Service | null>(null);
  const quickPos = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);
  const blobClips = useMemo(
    () =>
      [0.6, 3.1, 5.4, 0.6].map((seed) =>
        `path('${generateBlobPath(seed, { cx: 120, cy: 88, baseRadius: 75, points: 8 })}')`,
      ),
    [],
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!panelRef.current) return;
    if (!quickPos.current) {
      quickPos.current = {
        x: gsap.quickTo(panelRef.current, "x", { duration: 0.5, ease: "power3.out" }),
        y: gsap.quickTo(panelRef.current, "y", { duration: 0.5, ease: "power3.out" }),
      };
    }
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    quickPos.current.x(e.clientX - rect.left);
    quickPos.current.y(e.clientY - rect.top);
  };

  return (
    <section id="services" className="relative isolate overflow-hidden bg-background py-24 md:py-32">
      <GelBlob
        className="-right-24 bottom-0 hidden lg:block"
        size={480}
        blur={80}
        opacity={0.22}
        colors={["#181b5e", "#38bdf8"]}
      />
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
              Services
            </span>
            <h2 className="mt-4 text-display font-display font-semibold tracking-tight">
              Eleven disciplines,
              <br />
              one growth engine.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Every discipline plugs into the same system — so your channels
            compound instead of competing for budget.
          </p>
        </Reveal>

        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHovered(null)}
          className="relative mt-14"
        >
          <motion.div
            ref={panelRef}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden h-44 w-60 -translate-x-1/2 -translate-y-1/2 shadow-xl transition-opacity duration-200 lg:block"
            animate={{ clipPath: hovered ? blobClips : blobClips[0] }}
            transition={
              hovered
                ? { duration: 7, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.3 }
            }
            style={{
              opacity: hovered ? 1 : 0,
              background: hovered?.gradient,
            }}
          >
            {hovered && (
              <div className="flex h-full w-full items-center justify-center">
                <hovered.icon className="h-10 w-10 text-white/90" strokeWidth={1.5} />
              </div>
            )}
          </motion.div>

          <div className="border-t border-border">
            {SERVICES.map((service, i) => (
              <ServiceRowMotion key={service.name} service={service} index={i} onHover={setHovered} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
