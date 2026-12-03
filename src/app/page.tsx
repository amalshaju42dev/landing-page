import Image from "next/image";
import { ArrowRight, Award, BriefcaseBusiness, GraduationCap, MapPin, Search, Target } from "lucide-react";
import { ProjectCard, ServiceCard, SkillCategoryCard, WhyWorkCard } from "@/components/portfolio-cards";
import { Card, CtaLink, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { positioning, projects, services, skillCategories, whyWorkWithMe } from "@/lib/content";
import { site } from "@/lib/site";

const introPoints = [
  {
    icon: GraduationCap,
    title: "Education",
    text: "BCA graduate with a technology-backed foundation.",
  },
  {
    icon: Award,
    title: "Training",
    text: "Digital Marketing Certification from Aviv Academy.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Experience",
    text: "SEO internship exposure at Acodez and practical project work.",
  },
  {
    icon: Target,
    title: "Focus",
    text: "SEO, Meta Ads, and performance marketing with honest reporting.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid mask-fade-b" aria-hidden="true" />
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-24 top-44 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-10 lg:py-28">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                <MapPin className="h-4 w-4 text-violet-300" aria-hidden="true" />
                Digital Marketer in Kannur, Kerala
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Turning Digital Marketing Into Measurable Growth.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                {positioning} {site.role} with a practical focus on SEO, Meta Ads, and
                performance marketing for businesses that need clarity, execution, and reporting they
                can understand.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink href="/projects" trackEvent="cta_click" trackLabel="hero_explore_work">
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </CtaLink>
              <CtaLink href="/contact" variant="secondary" trackEvent="cta_click" trackLabel="hero_contact">
                Let&apos;s Work Together
              </CtaLink>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-2">
              {["SEO", "Meta Ads", "Performance Marketing", "Local SEO", "Conversion Optimization"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300"
                  >
                    {item}
                  </span>
                ),
              )}
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-violet-950/30">
              <Image
                src="/images/amal-workspace.jpg"
                alt="Amal Shaju working on a laptop in a modern office environment"
                width={960}
                height={1280}
                priority
                className="h-auto w-full rounded-[1.5rem] object-cover"
              />
              <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/10 bg-[#080812]/85 p-4 backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white">
                    <Search className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{site.name}</p>
                    <p className="text-xs text-slate-400">{site.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Section className="border-t border-white/10 bg-white/[0.02]">
        <SectionHeading
          eyebrow="Professional introduction"
          title="A practical digital marketing partner for growing businesses"
          description="Amal combines BCA education, Aviv Academy digital marketing training, Acodez SEO internship exposure, and project-based practice into a focused service offering."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {introPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <Reveal key={point.title} delay={index * 0.06} className="h-full">
                <Card className="h-full">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-600/25 to-blue-600/20 text-violet-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">{point.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{point.text}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Services overview"
          title="Marketing capabilities built around clear business outcomes"
          description="The service scope is intentionally focused on practical SEO, Meta Ads, strategy, and website optimization."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <CtaLink href="/services" variant="secondary">
            View all services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </CtaLink>
        </Reveal>
      </Section>

      <Section className="border-y border-white/10 bg-white/[0.02]">
        <SectionHeading
          eyebrow="Featured projects"
          title="Documented work with honest scope and verified-result labeling"
          description="Projects are separated by type so clients can understand what is live work, internship experience, practical work, or independent case-study material."
        />
        <div className="mt-12 grid gap-6 xl:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <CtaLink href="/projects">
            Explore the project portfolio
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </CtaLink>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Skills and tools"
          title="A focused toolkit for SEO, paid media, analytics, and websites"
          description="Skill categories are shown by capability area rather than fake percentage scores."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map((category, index) => (
            <SkillCategoryCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </Section>

      <Section className="border-t border-white/10 bg-white/[0.02]">
        <SectionHeading
          eyebrow="Why work with me"
          title="Clear communication, practical execution, and no invented metrics"
          description="The goal is to help businesses make better marketing decisions with work that is understandable and grounded in evidence."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyWorkWithMe.map((item, index) => (
            <WhyWorkCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </Section>

      <Section>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-700/25 via-[#0b0b16] to-blue-700/20 p-8 text-center sm:p-12">
            <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Have a business growth challenge? Let&apos;s talk.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300">
                Share your current marketing challenge and I will help clarify the best next step for
                SEO, Meta Ads, or website optimization.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <CtaLink href="/contact" trackEvent="cta_click" trackLabel="final_contact">Start a Conversation</CtaLink>
                <CtaLink href="/about" variant="secondary" trackEvent="cta_click" trackLabel="final_about">
                  Learn more about me
                </CtaLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
