"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { GelBlob } from "@/components/ui/gel-blob";

interface CaseStudy {
  name: string;
  industry: string;
  result: string;
}

const CASE_STUDIES: CaseStudy[] = [
  { name: "DTC Skincare Brand", industry: "E-Commerce", result: "+312% organic traffic" },
  { name: "B2B SaaS Platform", industry: "Software", result: "-38% CAC" },
  { name: "Regional Real Estate Group", industry: "Real Estate", result: "<10s response time" },
  { name: "Boutique Hospitality Brand", industry: "Hospitality", result: "1.9x conversion rate" },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function CaseStudyRow({ study, index }: { study: CaseStudy; index: number }) {
  const rowRef = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <motion.a
      ref={rowRef}
      href="#contact"
      data-cursor-hover
      data-cursor-text="View case"
      style={{ opacity }}
      initial={{ y: 20 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: EASE }}
      className="group focus-ring flex items-center justify-between gap-6 border-b border-border py-8 md:py-10"
    >
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {study.industry}
        </p>
        <h3 className="mt-2 font-display text-4xl font-semibold tracking-tight text-muted-foreground transition-colors duration-300 group-hover:text-foreground md:text-6xl">
          {study.name}
        </h3>
      </div>
      <div className="flex items-center gap-6">
        <p className="hidden font-display text-lg text-foreground sm:block">
          {study.result}
        </p>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-orange text-orange-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </motion.a>
  );
}

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="section-dark relative isolate overflow-hidden bg-background py-24 md:py-32"
    >
      <GelBlob
        className="-left-32 top-0 hidden lg:block"
        size={460}
        blur={90}
        opacity={0.35}
        colors={["#38bdf8", "#f9640c"]}
      />
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
              Featured Work
            </span>
            <h2 className="mt-4 text-display font-display font-semibold tracking-tight text-foreground">
              Proof, not promises
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 border-t border-border">
          {CASE_STUDIES.map((study, i) => (
            <CaseStudyRow key={study.name} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
