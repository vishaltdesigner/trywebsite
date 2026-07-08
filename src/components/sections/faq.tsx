import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { GelBlob } from "@/components/ui/gel-blob";

const FAQS = [
  {
    question: "How is Blue Chip Clicks different from a typical agency?",
    answer:
      "We build AI automation into every engagement, not just report on it. Your SEO, paid media, content, and web all feed into the same automated system — so channels compound instead of competing for the same budget.",
  },
  {
    question: "How quickly will we see results?",
    answer:
      "Paid media and automation typically show measurable movement within the first 2-4 weeks. SEO and content compound over 3-6 months, which is when most clients see their steepest growth curve.",
  },
  {
    question: "Do you work with our existing tools and CRM?",
    answer:
      "Yes. Our AI automation layer, including Odoo ERP integrations, is built to work with the CRM, ad platforms, and analytics stack you already run — we augment your systems rather than forcing a rebuild.",
  },
  {
    question: "What size brands do you work with?",
    answer:
      "We work best with growth-stage and established brands ready to invest in a full-funnel system — typically $10k-$150k+ in monthly ad and marketing spend.",
  },
  {
    question: "Can we start with just one service?",
    answer:
      "Absolutely. Most engagements start with one or two channels and expand as the automation layer proves out — there's no requirement to buy the full stack on day one.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative isolate mx-auto max-w-7xl overflow-hidden px-6 py-24 md:py-32">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
        <Reveal>
          <div className="md:sticky md:top-32">
            <GelBlob
              className="-left-24 -top-16 hidden lg:block"
              size={340}
              blur={70}
              opacity={0.25}
              colors={["#f9640c", "#38bdf8"]}
            />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange">
              FAQ
            </span>
            <h2 className="mt-4 text-display font-display font-semibold tracking-tight">
              Questions,
              <br />
              answered
            </h2>
            <p className="mt-5 max-w-xs text-muted-foreground">
              Can&apos;t find what you&apos;re looking for? Book a strategy call and ask us directly.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>
                  <span className="mr-5 font-display text-sm text-orange">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-xl md:text-2xl">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pl-[3.25rem]">{faq.answer}</div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
