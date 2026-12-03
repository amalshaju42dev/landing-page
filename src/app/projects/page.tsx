import type { Metadata } from "next";
import { ArrowRight, Camera, Info } from "lucide-react";
import { ProjectCard } from "@/components/portfolio-cards";
import { Card, CtaLink, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Amal Shaju's SEO and digital marketing projects, including Senora Suites, Million Ads, Acodez internship work, and Tooth Petals.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects and Case Studies | Amal Digital",
    description:
      "Documented SEO, Meta Ads, agency internship, and independent project work with honest result labeling.",
    url: "/projects",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Amal Digital | Digital Marketer in Kannur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects and Case Studies | Amal Digital",
    description:
      "Documented SEO, Meta Ads, agency internship, and independent project work with honest result labeling.",
    images: ["/twitter-image"],
  },
};

const statusLegend = [
  "Client project: work shared as client-related experience.",
  "Internship experience: agency exposure and supporting SEO tasks.",
  "Practical project: learning or campaign-planning work.",
  "Independent case study: self-directed analysis or planning project.",
];

export default function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-300">
              Projects / Case Studies
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Practical work, clearly labeled by type.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Each project includes the business context, challenge, objective, research, strategy,
              tools, work completed, and an honest results statement. Verified metrics are only
              published when they are real and approved.
            </p>
          </Reveal>
        </div>
      </section>

      <Section>
        <Reveal>
          <Card className="border-blue-400/20 bg-blue-400/[0.06]">
            <div className="flex items-start gap-4">
              <Info className="mt-1 h-6 w-6 shrink-0 text-blue-300" aria-hidden="true" />
              <div>
                <h2 className="text-lg font-semibold text-white">How project types are labeled</h2>
                <div className="mt-4 grid gap-3 text-sm leading-6 text-slate-300 md:grid-cols-2">
                  {statusLegend.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        <div className="mt-12 grid gap-8 xl:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </Section>

      <Section className="border-t border-white/10 bg-white/[0.02]">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Evidence"
              title="Screenshots and verified results can be added when approved"
              description="The current portfolio intentionally avoids fake traffic charts, invented rankings, and unverified lead claims. When client approval or public evidence is available, project pages can include screenshots and approved metrics."
            />
            <Reveal delay={0.1} className="mt-8">
              <CtaLink href="/contact" trackEvent="cta_click" trackLabel="projects_contact">
                Discuss a project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </CtaLink>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Card>
              <Camera className="h-8 w-8 text-violet-300" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-white">What can be shared safely</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                <li>Approved screenshots of dashboards, reports, or campaign setups.</li>
                <li>Verified rankings, traffic, lead, or conversion metrics with context.</li>
                <li>Client testimonials only after written permission.</li>
                <li>Before-and-after examples where the baseline is documented.</li>
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
