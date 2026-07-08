import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Clients } from "@/components/sections/clients";
import { About } from "@/components/sections/about";
import { ServicesList } from "@/components/sections/services-list";
import { CaseStudies } from "@/components/sections/case-studies";
import { AIAutomationDeepDive } from "@/components/sections/ai-automation-deepdive";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Statistics } from "@/components/sections/statistics";
import { Industries } from "@/components/sections/industries";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <CaseStudies />
        <About />
        <ServicesList />
        <AIAutomationDeepDive />
        <ProcessTimeline />
        <Statistics />
        <Industries />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
