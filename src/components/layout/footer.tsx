"use client";

import { useState, type FormEvent, type SVGProps } from "react";
import { Gem, ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import { GelBlob } from "@/components/ui/gel-blob";

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2H22l-7.6 8.7L23.3 22H16.6l-5.2-6.8L5.4 22H2.3l8.1-9.3L1.7 2h6.9l4.7 6.2L18.9 2Zm-1.2 18h1.7L7.4 3.9H5.6L17.7 20Z" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.15 1.45-2.15 2.94v5.66H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.44v6.3ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const SOCIALS = [
  { label: "X (Twitter)", href: "#", icon: XIcon },
  { label: "LinkedIn", href: "#", icon: LinkedInIcon },
  { label: "Instagram", href: "#", icon: InstagramIcon },
];

const LINK_GROUPS = [
  {
    title: "Services",
    links: [
      { label: "AI Automation", href: "#services" },
      { label: "AI Voice Agents", href: "#services" },
      { label: "SEO", href: "#services" },
      { label: "Google & Meta Ads", href: "#services" },
      { label: "Odoo ERP", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "Process", href: "#process" },
      { label: "Industries", href: "#industries" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-4 md:gap-8">
        <div className="md:col-span-1">
          <a href="#top" className="focus-ring flex items-center gap-2 font-display text-lg font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white">
              <Gem className="h-4 w-4" strokeWidth={2.25} />
            </span>
            Blue Chip Clicks
          </a>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            A premium digital agency for brands that want to lead their category.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <Magnetic key={label}>
                <a
                  href={href}
                  aria-label={label}
                  data-cursor-hover
                  className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        {LINK_GROUPS.map((group) => (
          <div key={group.title}>
            <h3 className="font-display text-sm font-semibold">{group.title}</h3>
            <ul className="mt-4 space-y-3">
              {group.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="focus-ring text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="font-display text-sm font-semibold">Growth insights</h3>
          <p className="mt-4 text-sm text-muted-foreground">
            One email a month. No fluff — just what&apos;s working in growth.
          </p>
          <form onSubmit={handleSubmit} className="relative mt-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              aria-label="Email address"
              disabled={status === "success"}
              className="focus-ring h-11 w-full rounded-full border border-border bg-background pl-4 pr-11 text-sm placeholder:text-muted-foreground/60 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={status === "success"}
              aria-label="Subscribe"
              className="focus-ring absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105 disabled:opacity-60"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          {status === "success" && (
            <p className="mt-2 text-xs text-primary">You&apos;re on the list.</p>
          )}
        </div>
      </div>

      <div className="relative isolate select-none overflow-hidden">
        <GelBlob
          className="left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block"
          size={480}
          blur={90}
          opacity={0.16}
          colors={["#181b5e", "#38bdf8"]}
        />
        <p
          aria-hidden="true"
          className="translate-y-[0.18em] whitespace-nowrap text-center font-display font-semibold leading-none"
          style={{
            fontSize: "clamp(4rem, 16vw, 13rem)",
            WebkitTextStroke: "1px rgba(17,17,17,0.1)",
            color: "transparent",
          }}
        >
          BLUE CHIP CLICKS
        </p>
      </div>

      <div className="relative border-t border-border px-6 py-6">
        <p className="mx-auto max-w-7xl text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Blue Chip Clicks. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
