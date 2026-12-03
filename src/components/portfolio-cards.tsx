import {
  BarChart3,
  CheckCircle2,
  Compass,
  FileSearch,
  Globe,
  Lightbulb,
  Megaphone,
  Search,
  Target,
  Wrench,
} from "lucide-react";
import type {
  Faq,
  ProcessStep,
  Project,
  Service,
  SkillCategory,
  TimelineItem,
  WhyWorkItem,
} from "@/lib/content";
import { Card, CtaLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";

const serviceIcons = [Search, Megaphone, Compass, Globe];
const skillIcons = [Search, Target, BarChart3, Wrench];

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-300">
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = serviceIcons[index % serviceIcons.length];

  return (
    <Reveal delay={index * 0.06} className="h-full">
      <Card className="flex h-full flex-col">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-600/25 to-blue-600/20 text-violet-200">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">{service.summary}</p>
        <div className="mt-5 flex-1">
          <List items={service.deliverables} />
        </div>
        <CtaLink href="/contact" variant="secondary" className="mt-6 w-full" trackEvent="cta_click" trackLabel="service_discuss">
          Discuss this service
        </CtaLink>
      </Card>
    </Reveal>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <Card className="flex h-full flex-col overflow-hidden p-0">
        <div className="border-b border-white/10 bg-gradient-to-br from-violet-700/30 via-[#101024] to-blue-700/20 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-200">
              {project.industry}
            </p>
            <div className="shrink-0 rounded-full border border-white/15 bg-black/20 px-3 py-1 text-xs font-medium text-slate-200">
              {project.status}
            </div>
          </div>
          <h3 className="mt-3 text-2xl font-semibold text-white">{project.title}</h3>
          <p className="mt-2 text-sm text-slate-300">Focus: {project.focus}</p>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-sm leading-6 text-slate-300">{project.overview}</p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Lightbulb className="h-4 w-4 text-violet-300" aria-hidden="true" />
                Challenge
              </h4>
              <p className="mt-2 text-sm leading-6 text-slate-400">{project.challenge}</p>
            </div>
            <div>
              <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Target className="h-4 w-4 text-blue-300" aria-hidden="true" />
                Objective
              </h4>
              <p className="mt-2 text-sm leading-6 text-slate-400">{project.objective}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-white">Research</h4>
              <div className="mt-3">
                <List items={project.research} />
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Strategy</h4>
              <div className="mt-3">
                <List items={project.strategy} />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-white">Work completed</h4>
            <div className="mt-3">
              <List items={project.workCompleted} />
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="flex items-start gap-3">
              <BarChart3 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
              <div>
                <h4 className="text-sm font-semibold text-white">Results</h4>
                <p className="mt-1 text-sm leading-6 text-slate-400">{project.results}</p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </Reveal>
  );
}

export function SkillCategoryCard({ category, index }: { category: SkillCategory; index: number }) {
  const Icon = skillIcons[index % skillIcons.length];

  return (
    <Reveal delay={index * 0.06} className="h-full">
      <Card className="h-full">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-violet-200">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-semibold text-white">{category.title}</h3>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-100"
            >
              {skill}
            </span>
          ))}
        </div>
      </Card>
    </Reveal>
  );
}

export function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  return (
    <Reveal delay={index * 0.05}>
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-5">
        <div className="flex items-start gap-4">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-blue-600 text-sm font-bold text-white">
            {String(index + 1).padStart(2, "0")}
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function ProcessCard({ step, index }: { step: ProcessStep; index: number }) {
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <Card className="h-full">
        <p className="text-sm font-semibold text-violet-300">{step.step}</p>
        <h3 className="mt-3 text-xl font-semibold text-white">{step.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-400">{step.description}</p>
      </Card>
    </Reveal>
  );
}

export function WhyWorkCard({ item, index }: { item: WhyWorkItem; index: number }) {
  return (
    <Reveal delay={index * 0.04} className="h-full">
      <Card className="h-full">
        <FileSearch className="h-5 w-5 text-blue-300" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
      </Card>
    </Reveal>
  );
}

export function FaqCard({ faq, index }: { faq: Faq; index: number }) {
  return (
    <Reveal delay={index * 0.04}>
      <Card>
        <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-400">{faq.answer}</p>
      </Card>
    </Reveal>
  );
}
