import type { Metadata } from "next";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ProcessCard, ServiceCard } from "@/components/portfolio-cards";
import { Card, CtaLink, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { process, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Amal Shaju's digital marketing services in Kannur: SEO, Meta Ads management, digital marketing strategy, and website optimization.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Digital Marketing Services in Kannur | Amal Digital",
    description:
      "SEO, Meta Ads management, digital marketing strategy, and website optimization for growing businesses.",
    url: "/services",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Amal Digital | Digital Marketer in Kannur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Services in Kannur | Amal Digital",
    description:
      "SEO, Meta Ads management, digital marketing strategy, and website optimization for growing businesses.",
    images: ["/twitter-image"],
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-300">Services</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Focused digital marketing services for measurable growth.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Services are scoped around practical experience: SEO, Meta Ads, marketing strategy,
              and website optimization. The aim is to solve clear business problems without
              overpromising outcomes.
            </p>
          </Reveal>
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow="What I offer"
          title="Four core service areas"
          description="Each service area lists the actual deliverables and working scope instead of vague agency promises."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </Section>

      <Section className="border-y border-white/10 bg-white/[0.02]">
        <SectionHeading
          eyebrow="Marketing process"
          title="A simple process from research to optimization"
          description="The process keeps work organized, measurable, and connected to business goals."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {process.map((step, index) => (
            <ProcessCard key={step.title} step={step} index={index} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Honest scope"
              title="Clear about current capability and next steps"
              description="As a developing digital marketing professional, the portfolio avoids claiming expertise beyond practical experience. The right first step is usually a focused audit, campaign plan, or website review."
            />
            <Reveal delay={0.1} className="mt-8">
              <CtaLink href="/contact" trackEvent="cta_click" trackLabel="services_contact">
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </CtaLink>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Card className="border-emerald-400/20 bg-emerald-400/[0.06]">
              <ShieldCheck className="h-8 w-8 text-emerald-300" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-white">What this means for you</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                <li>Clear deliverables before work starts.</li>
                <li>Research and strategy before execution.</li>
                <li>Reporting focused on meaningful metrics.</li>
                <li>No fabricated case-study results.</li>
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
