import { NumberTicker } from "@/components/ui/number-ticker";
import { Reveal } from "@/components/ui/reveal";
import { GelBlob } from "@/components/ui/gel-blob";

const STATS = [
  { value: 4.2, decimals: 1, suffix: "x", label: "Avg. organic traffic growth" },
  { value: 180, suffix: "+", label: "Brands scaled" },
  { value: 120, prefix: "$", suffix: "M+", label: "Ad spend managed profitably" },
  { value: 98, suffix: "%", label: "Client retention rate" },
];

export function Statistics() {
  return (
    <section id="statistics" className="relative isolate overflow-hidden border-y border-border bg-surface py-20">
      <GelBlob
        className="left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block"
        size={620}
        blur={100}
        opacity={0.18}
        colors={["#181b5e", "#38bdf8"]}
      />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
            Statistics
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Numbers that compound
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="text-center">
              <div className="font-display text-4xl font-semibold text-primary md:text-5xl">
                <NumberTicker
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals ?? 0}
                />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
