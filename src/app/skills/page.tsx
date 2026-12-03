import type { Metadata } from "next";
import { ArrowRight, BarChart3, Search, Target, Wrench } from "lucide-react";
import { SkillCategoryCard } from "@/components/portfolio-cards";
import { Card, CtaLink, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { skillCategories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Skills & Tools",
  description:
    "View Amal Shaju's digital marketing skills and tools across SEO, Meta Ads, analytics, WordPress, SEMrush, Canva, Google Ads, and Meta Business Suite.",
  alternates: {
    canonical: "/skills",
  },
  openGraph: {
    title: "Skills and Tools | Amal Digital",
    description:
      "SEO, paid advertising, analytics, and tools for a practical digital marketing workflow.",
    url: "/skills",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Amal Digital | Digital Marketer in Kannur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Skills and Tools | Amal Digital",
    description:
      "SEO, paid advertising, analytics, and tools for a practical digital marketing workflow.",
    images: ["/twitter-image"],
  },
};

const capabilityCards = [
  {
    icon: Search,
    title: "SEO capability",
    text: "Keyword research, competitor analysis, on-page and technical SEO, local SEO, content optimization, and reporting fundamentals.",
  },
  {
    icon: Target,
    title: "Paid media capability",
    text: "Meta Ads campaign structure, audience targeting, creative testing, lead generation, and optimization basics.",
  },
  {
    icon: BarChart3,
    title: "Analytics capability",
    text: "Google Analytics 4, Google Search Console, and performance reporting used to understand what is actually working.",
  },
  {
    icon: Wrench,
    title: "Practical tools",
    text: "SEMrush, WordPress, Canva, Google Ads, and Meta Business Suite support research, execution, creative, and reporting work.",
  },
];

export default function SkillsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-300">
              Skills & Tools
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              A focused capability map for practical digital marketing.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Skills are grouped by capability area instead of fake percentage bars. The list reflects
              current learning, internship exposure, and project-based practice.
            </p>
          </Reveal>
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Capability dashboard"
          title="Skills organized by work area"
          description="This dashboard is designed to be honest, scannable, and useful for recruiters, agencies, and potential clients."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map((category, index) => (
            <SkillCategoryCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </Section>

      <Section className="border-y border-white/10 bg-white/[0.02]">
        <SectionHeading
          eyebrow="How the skills connect"
          title="Research, execution, measurement, and iteration"
          description="The toolkit supports a complete workflow rather than isolated tactics."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {capabilityCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={index * 0.06} className="h-full">
                <Card className="h-full">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-600/25 to-blue-600/20 text-violet-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{card.text}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section>
        <Reveal>
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-700/20 via-[#0b0b16] to-blue-700/10 p-8 text-center sm:p-10">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Need help turning these skills into a growth plan?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300">
              A first conversation can clarify whether SEO, Meta Ads, analytics, or website
              optimization is the most practical starting point.
            </p>
            <CtaLink href="/contact" className="mt-7" trackEvent="cta_click" trackLabel="skills_contact">
              Start a Conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CtaLink>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
