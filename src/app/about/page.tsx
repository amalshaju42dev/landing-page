import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Award, BookOpen, Brain, BriefcaseBusiness, Compass, LineChart, Search, Target } from "lucide-react";
import { TimelineCard } from "@/components/portfolio-cards";
import { Card, CtaLink, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { timeline } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Amal Shaju, a digital marketer in Kannur with BCA education, Aviv Academy training, Acodez SEO internship exposure, and a practical focus on SEO and Meta Ads.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Amal Shaju | Digital Marketer in Kannur",
    description:
      "BCA education, Aviv Academy digital marketing training, Acodez SEO internship exposure, and a practical growth mindset.",
    url: "/about",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Amal Digital | Digital Marketer in Kannur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Amal Shaju | Digital Marketer in Kannur",
    description:
      "BCA education, Aviv Academy digital marketing training, Acodez SEO internship exposure, and a practical growth mindset.",
    images: ["/twitter-image"],
  },
};

const storyCards = [
  {
    icon: BookOpen,
    title: "Educational background",
    text: "Amal holds a Bachelor of Computer Applications (BCA), giving the marketing work a practical technology and analytical foundation.",
  },
  {
    icon: Award,
    title: "Digital marketing journey",
    text: "The journey started with structured digital marketing education and moved into practical SEO, campaign planning, and performance-focused learning.",
  },
  {
    icon: Search,
    title: "SEO learning and experience",
    text: "SEO work includes keyword research, competitor analysis, on-page SEO, technical SEO basics, local SEO, content optimization, and reporting.",
  },
  {
    icon: Target,
    title: "Meta Ads knowledge",
    text: "Meta Ads work covers campaign strategy, audience research, campaign setup, creative testing, lead generation, and optimization fundamentals.",
  },
  {
    icon: LineChart,
    title: "Performance marketing interest",
    text: "The long-term focus is performance marketing: connecting spend, content, search visibility, and website experience to measurable outcomes.",
  },
  {
    icon: Compass,
    title: "Problem-solving approach",
    text: "Marketing problems are approached by clarifying the audience, offer, funnel, current baseline, and highest-impact next step before execution.",
  },
  {
    icon: Brain,
    title: "Career vision",
    text: "The goal is to grow as a performance marketer who can turn research, creativity, and data into clear business growth decisions.",
  },
];

const philosophy = [
  "Start with the business problem, not the tactic.",
  "Use research to reduce guessing.",
  "Publish only verified results.",
  "Explain decisions in plain language.",
  "Improve every campaign cycle with evidence.",
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-300">About</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              A digital marketer building practical growth systems from Kannur.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Amal Shaju is a beginner-to-practical digital marketer focused on SEO, Meta Ads, and
              performance marketing. The work is shaped by BCA education, Aviv Academy training,
              Acodez SEO internship exposure, and a strong preference for honest, measurable
              marketing.
            </p>
          </Reveal>
        </div>
      </section>

      <Section className="border-b border-white/10 bg-white/[0.02]">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-3">
              <Image
                src="/images/amal-portrait.jpg"
                alt="Professional portrait of Amal Shaju, digital marketer from Kannur"
                width={830}
                height={1061}
                className="h-auto w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who I am"
              title="Marketing with a technology mindset and a business outcome focus"
              description="I am Amal Shaju, a digital marketer based in Kannur, Kerala. My positioning is simple: help businesses improve online visibility, attract the right audience, and generate quality leads through SEO and paid advertising."
            />
            <Reveal delay={0.1} className="mt-8">
              <Card>
                <div className="flex items-start gap-4">
                  <BriefcaseBusiness className="mt-1 h-6 w-6 shrink-0 text-violet-300" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">Current positioning</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {site.role}. The work is intentionally scoped to practical services that match
                      current experience: SEO, Meta Ads management, digital marketing strategy, and
                      website optimization.
                    </p>
                  </div>
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Background and approach"
          title="Education, training, and practical exposure shape the way I work"
          description="The portfolio reflects a learning path from computer applications to digital marketing certification, agency internship exposure, and hands-on project practice."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {storyCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={index * 0.04} className="h-full">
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

      <Section className="border-y border-white/10 bg-white/[0.02]">
        <SectionHeading
          eyebrow="Professional timeline"
          title="A clear path from education to practical marketing work"
          description="The timeline shows the main milestones without inventing job titles, clients, or results."
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-5">
          {timeline.map((item, index) => (
            <TimelineCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Marketing philosophy"
              title="Research-led, honest, and outcome-focused"
              description="My marketing philosophy is to understand the business before choosing tactics, publish only verified results, and keep improving based on evidence."
            />
            <Reveal delay={0.1} className="mt-8">
              <Card className="border-violet-400/20 bg-gradient-to-br from-violet-700/20 to-blue-700/10">
                <p className="text-lg font-medium leading-8 text-white">
                  “Marketing should connect the right audience to the right offer through useful
                  content, clear campaigns, and continuous optimization.”
                </p>
                <p className="mt-4 text-sm text-slate-400">— Amal Shaju</p>
              </Card>
            </Reveal>
          </div>
          <div className="grid gap-4">
            {philosophy.map((item, index) => (
              <Reveal key={item} delay={index * 0.05}>
                <Card className="flex items-center gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet-500/15 text-sm font-bold text-violet-200">
                    {index + 1}
                  </span>
                  <p className="text-sm font-medium leading-6 text-slate-200">{item}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section className="border-t border-white/10 bg-white/[0.02]">
        <Reveal>
          <div className="rounded-[2rem] border border-white/10 bg-[#0b0b16] p-8 text-center sm:p-10">
            <h2 className="text-3xl font-semibold tracking-tight text-white">Want to work together?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300">
              The best starting point is a conversation about your business, current marketing
              challenge, and the outcome you want to improve.
            </p>
            <CtaLink href="/contact" className="mt-7" trackEvent="cta_click" trackLabel="about_contact">
              Start a Conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CtaLink>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
