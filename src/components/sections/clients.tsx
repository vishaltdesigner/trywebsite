import {
  Building2,
  Heart,
  Home,
  ShoppingBag,
  UtensilsCrossed,
  Landmark,
  GraduationCap,
  Plane,
} from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";

const INDUSTRIES = [
  { icon: ShoppingBag, label: "E-Commerce" },
  { icon: Landmark, label: "Fintech" },
  { icon: Heart, label: "Healthcare" },
  { icon: Home, label: "Real Estate" },
  { icon: UtensilsCrossed, label: "Hospitality" },
  { icon: Building2, label: "B2B SaaS" },
  { icon: GraduationCap, label: "Education" },
  { icon: Plane, label: "Travel" },
];

const TRUST_STATS = [
  { value: "150+", label: "Brands scaled" },
  { value: "98%", label: "Client retention" },
  { value: "9 yrs", label: "In business" },
];

export function Clients() {
  return (
    <section className="relative border-y border-border bg-surface py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 md:flex-row md:justify-between md:gap-10">
        <Reveal>
          <p className="text-center text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground md:text-left">
            Trusted by brands across every vertical
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex items-center gap-6">
            {TRUST_STATS.map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-6">
                {i > 0 && <div className="h-8 w-px bg-border" aria-hidden="true" />}
                <div className="text-center">
                  <p className="font-display text-lg font-semibold text-primary">{stat.value}</p>
                  <p className="text-[11px] text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Marquee pauseOnHover className="mt-6">
        {INDUSTRIES.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2.5 rounded-full border border-border bg-background px-5 py-2.5 text-sm text-foreground/80"
          >
            <Icon className="h-4 w-4 text-primary" strokeWidth={1.75} />
            {label}
          </div>
        ))}
      </Marquee>
    </section>
  );
}
