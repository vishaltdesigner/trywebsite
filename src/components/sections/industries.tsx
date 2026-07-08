import {
  Building2,
  Heart,
  Home,
  ShoppingBag,
  UtensilsCrossed,
  Landmark,
  GraduationCap,
  Plane,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { GelBlob } from "@/components/ui/gel-blob";

interface Industry {
  icon: LucideIcon;
  name: string;
  description: string;
}

const INDUSTRIES: Industry[] = [
  { icon: ShoppingBag, name: "E-Commerce", description: "Funnels engineered for repeat purchase." },
  { icon: Landmark, name: "Fintech", description: "Trust-led growth for regulated products." },
  { icon: Heart, name: "Healthcare", description: "Compliant marketing that still converts." },
  { icon: Home, name: "Real Estate", description: "Inbound systems for high-ticket decisions." },
  { icon: UtensilsCrossed, name: "Hospitality", description: "Bookings driven by brand and speed." },
  { icon: Building2, name: "B2B SaaS", description: "Pipeline built on content and product-led demand." },
  { icon: GraduationCap, name: "Education", description: "Enrollment funnels that respect the decision cycle." },
  { icon: Plane, name: "Travel", description: "Seasonal demand captured at the right moment." },
];

export function Industries() {
  return (
    <section id="industries" className="relative isolate overflow-hidden bg-background py-24 md:py-32">
      <GelBlob
        className="-right-28 bottom-0 hidden lg:block"
        size={440}
        blur={85}
        opacity={0.2}
        colors={["#f9640c", "#38bdf8"]}
      />
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
            Industries
          </span>
          <h2 className="mt-4 text-display font-display font-semibold tracking-tight">
            We speak the language of your category
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, i) => (
            <Reveal key={industry.name} delay={(i % 4) * 0.06}>
              <div className="group flex h-full flex-col gap-4 border-b border-r border-border p-8 transition-colors duration-300 hover:bg-surface">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-muted-foreground/50 transition-all duration-500 ease-out group-hover:rotate-[8deg] group-hover:rounded-[28%] group-hover:bg-primary/10 group-hover:text-primary">
                  <industry.icon
                    className="h-6 w-6 grayscale transition-all duration-300 group-hover:scale-110 group-hover:grayscale-0"
                    strokeWidth={1.5}
                  />
                </span>
                <h3 className="font-display text-lg font-semibold transition-colors duration-300 group-hover:text-primary">
                  {industry.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {industry.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
