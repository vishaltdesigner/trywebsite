import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { GelBlob } from "@/components/ui/gel-blob";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-primary py-24 text-white md:py-32"
    >
      <GelBlob
        className="-left-20 -top-24"
        size={480}
        blur={90}
        opacity={0.6}
        colors={["#7dd3fc", "#38bdf8"]}
      />
      <GelBlob
        className="-bottom-32 -right-16 hidden sm:block"
        size={420}
        blur={90}
        opacity={0.5}
        colors={["#fdba74", "#f9640c"]}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
            Contact
          </span>
          <h2 className="mt-6 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Let&apos;s build something your competitors will study.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Tell us about your brand and where growth has stalled. We&apos;ll
            reply within one business day with next steps.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
              <a
                href="mailto:hello@bluechipclicks.com"
                data-cursor-hover
                data-cursor-text="Email"
                className="focus-ring group flex items-center gap-3 text-xl font-medium sm:text-2xl"
              >
                <Mail className="h-5 w-5 text-orange" strokeWidth={1.75} />
                hello@bluechipclicks.com
                <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
              <a
                href="tel:+15550000000"
                data-cursor-hover
                className="focus-ring flex items-center gap-3 text-xl font-medium sm:text-2xl"
              >
                <Phone className="h-5 w-5 text-orange" strokeWidth={1.75} />
                +1 (555) 000-0000
              </a>
            </div>

            <Magnetic>
              <a
                href="mailto:hello@bluechipclicks.com"
                data-cursor-hover
                data-cursor-text="Let's talk"
                className="focus-ring inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-8 text-sm font-semibold text-primary shadow-[0_8px_24px_-10px_rgba(0,0,0,0.4)] transition-transform hover:-translate-y-0.5"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
