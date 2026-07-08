import { Reveal } from "@/components/ui/reveal";
import { GelBlob } from "@/components/ui/gel-blob";

export function About() {
  return (
    <section id="about" className="relative isolate bg-background py-24 md:py-32">
      <GelBlob
        className="-right-32 top-10 hidden lg:block"
        size={460}
        blur={70}
        opacity={0.28}
        colors={["#f9640c", "#181b5e"]}
      />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
                About
              </span>
              <h2 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
                We&apos;re the growth partner brands hire{" "}
                <span className="text-muted-foreground">
                  when the template stops working.
                </span>
              </h2>
            </Reveal>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-4">
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Founded on the belief that growth should feel like craft, not
                a checklist. We pair AI automation with hands-on strategy,
                design, and media buying — one accountable team instead of
                three disconnected vendors.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="flex items-center gap-6 border-t border-border pt-6">
                <div>
                  <p className="font-display text-4xl font-semibold">150+</p>
                  <p className="mt-1 text-sm text-muted-foreground">Brands scaled</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div>
                  <p className="font-display text-4xl font-semibold">9</p>
                  <p className="mt-1 text-sm text-muted-foreground">Years in business</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
