import type { Metadata } from "next";
import { Code2, Mail, MapPin, MessageCircle } from "lucide-react";
import { FaqCard } from "@/components/portfolio-cards";
import { ContactForm } from "@/components/contact-form";
import { Card, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { faqs } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Amal Shaju for digital marketing projects in Kannur and Kerala. Discuss SEO, Meta Ads, performance marketing, and website optimization.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Amal Digital | Digital Marketer in Kannur",
    description:
      "Start a conversation about SEO, Meta Ads, digital marketing strategy, or website optimization.",
    url: "/contact",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Amal Digital | Digital Marketer in Kannur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Amal Digital | Digital Marketer in Kannur",
    description:
      "Start a conversation about SEO, Meta Ads, digital marketing strategy, or website optimization.",
    images: ["/twitter-image"],
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-300">Contact</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Have a business growth challenge? Let&apos;s talk.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Share your business type, current marketing challenge, website if available, and the
              outcome you want to improve. The first step is a clear conversation, not a sales pitch.
            </p>
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Start a conversation"
              title="Tell me what you want to improve"
              description="Use the form for project inquiries. It is a front-end preview until a form service or email workflow is connected."
            />
            <Reveal delay={0.1} className="mt-8">
              <ContactForm />
            </Reveal>
          </div>

          <div className="space-y-5">
            <Reveal>
              <Card>
                <h2 className="text-lg font-semibold text-white">Direct contact</h2>
                <div className="mt-5 space-y-4">
                  <a
                    href={`mailto:${site.email}`}
                    data-track-event="email_click"
                    data-track-label="contact_page_email"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-200 transition hover:border-violet-400/40 hover:text-white"
                  >
                    <Mail className="h-5 w-5 text-violet-300" aria-hidden="true" />
                    {site.email}
                  </a>
                  <a
                    href={site.whatsapp}
                    data-track-event="whatsapp_click"
                    data-track-label="contact_page_whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-200 transition hover:border-violet-400/40 hover:text-white"
                  >
                    <MessageCircle className="h-5 w-5 text-emerald-300" aria-hidden="true" />
                    WhatsApp: {site.phoneDisplay}
                  </a>
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-200">
                    <MapPin className="h-5 w-5 text-blue-300" aria-hidden="true" />
                    {site.location}
                  </div>
                  <a
                    href={site.github}
                    data-track-event="github_click"
                    data-track-label="contact_page_github"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-200 transition hover:border-violet-400/40 hover:text-white"
                  >
                    <Code2 className="h-5 w-5 text-slate-300" aria-hidden="true" />
                    GitHub profile
                  </a>
                  {site.linkedin ? (
                    <a
                      href={site.linkedin}
                      data-track-event="linkedin_click"
                      data-track-label="contact_page_linkedin"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-200 transition hover:border-violet-400/40 hover:text-white"
                    >
                      LinkedIn profile
                    </a>
                  ) : (
                    <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-sm text-slate-400">
                      LinkedIn profile link will be added here once the correct profile URL is
                      confirmed.
                    </div>
                  )}
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.1}>
              <Card className="border-violet-400/20 bg-violet-500/[0.06]">
                <h2 className="text-lg font-semibold text-white">Best projects to contact about</h2>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300">
                  <li>SEO for a local or service business.</li>
                  <li>Meta Ads campaign planning or lead generation.</li>
                  <li>Website or landing page optimization.</li>
                  <li>Marketing strategy for a startup or growing brand.</li>
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="border-t border-white/10 bg-white/[0.02]">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions before starting"
          description="Short answers about services, project evidence, location, and how to begin."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-5">
          {faqs.map((faq, index) => (
            <FaqCard key={faq.question} faq={faq} index={index} />
          ))}
        </div>
      </Section>
    </>
  );
}
