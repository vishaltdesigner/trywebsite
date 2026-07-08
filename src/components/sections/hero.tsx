"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { GelBlob } from "@/components/ui/gel-blob";
import { BackgroundVideo } from "@/components/ui/background-video";
import { staggerContainer, staggerItem } from "@/components/ui/reveal";
import { IMAGES, VIDEOS, unsplashUrl } from "@/lib/images";

const FloatingShapes = dynamic(
  () => import("@/components/three/floating-shapes").then((m) => m.FloatingShapes),
  { ssr: false },
);

const HEADLINE_WORDS = ["Growth,", "engineered", "like", "craft."];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MARQUEE_ITEMS = [
  "AI Automation",
  "Web & Product",
  "Brand",
  "Performance Marketing",
  "SEO",
  "Content",
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const panelAX = useTransform(springX, [0, 1], [-14, 14]);
  const panelAY = useTransform(springY, [0, 1], [-10, 10]);
  const panelBX = useTransform(springX, [0, 1], [10, -10]);
  const panelBY = useTransform(springY, [0, 1], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative isolate overflow-hidden bg-background pt-40 pb-20 md:pt-48"
    >
      <GelBlob
        className="-left-40 -top-20 hidden md:block"
        size={520}
        blur={80}
        opacity={0.3}
        colors={["#38bdf8", "#181b5e"]}
      />
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-full max-w-2xl opacity-90 lg:block">
          <FloatingShapes />
        </div>
      )}
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              Premium Digital Agency
            </span>

            <motion.h1
              variants={staggerContainer(0.09, 0.1)}
              initial="hidden"
              animate="show"
              className="mt-6 text-balance text-hero font-display font-semibold tracking-tight text-foreground"
            >
              {HEADLINE_WORDS.map((word, i) => (
                <motion.span
                  key={word + i}
                  variants={staggerItem}
                  className={
                    word === "craft."
                      ? "mr-4 inline-block italic text-primary last:mr-0"
                      : "mr-4 inline-block last:mr-0"
                  }
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE_OUT }}
              className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground"
            >
              Blue Chip Clicks is a full-service digital agency — AI
              automation, web, brand, and performance marketing — built for
              brands who want to lead their category, not follow a template.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease: EASE_OUT }}
              className="mt-10 flex items-center gap-5"
            >
              <Magnetic>
                <Button size="lg" asChild>
                  <a href="#contact">
                    Start a Project
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </Magnetic>
              <a
                href="#case-studies"
                data-cursor-text="View"
                className="focus-ring text-sm font-semibold text-foreground underline decoration-orange decoration-2 underline-offset-4"
              >
                See our work
              </a>
            </motion.div>
          </motion.div>

          <div className="relative hidden lg:col-span-5 lg:block">
            <motion.div
              style={{ x: panelAX, y: panelAY }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT }}
              className="absolute right-0 top-0 h-[340px] w-[280px] overflow-hidden rounded-[1.75rem] shadow-[0_20px_60px_-20px_rgba(24,27,94,0.35)]"
            >
              <BackgroundVideo
                src={VIDEOS.heroTeam}
                poster={unsplashUrl(IMAGES.officeTeam[0], 800)}
                alt="Agency team collaborating on a marketing campaign"
              />
            </motion.div>
            <motion.div
              style={{ x: panelBX, y: panelBY }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: EASE_OUT }}
              className="absolute left-2 top-[260px] h-[190px] w-[210px] overflow-hidden rounded-[1.75rem] border border-border shadow-lg"
            >
              <Image
                src={unsplashUrl(IMAGES.dashboards[0], 700)}
                alt="Marketing analytics dashboard showing campaign performance"
                fill
                className="object-cover"
                sizes="210px"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE_OUT }}
              className="absolute right-6 top-[330px] flex h-24 w-24 items-center justify-center rounded-full bg-orange text-xs font-semibold uppercase tracking-wide text-orange-foreground"
            >
              Since 2016
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mt-24 border-y border-border py-4">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-8 motion-reduce:animate-none">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={i}
                className="flex items-center gap-8 text-sm font-medium uppercase tracking-wide text-muted-foreground"
              >
                {item}
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
