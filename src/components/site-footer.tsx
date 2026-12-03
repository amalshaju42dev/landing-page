import Link from "next/link";
import { Code2, Mail, MapPin, MessageCircle } from "lucide-react";
import { navLinks, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#06060f] px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto grid w-full max-w-7xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold text-white">{site.brand}</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
            {site.role}. Helping businesses improve online visibility, attract the right audience, and
            generate quality leads through SEO and paid advertising.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              data-track-event="email_click"
              data-track-label="footer_email_icon"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
              aria-label="Email Amal Shaju"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={site.whatsapp}
              data-track-event="whatsapp_click"
              data-track-label="footer_whatsapp_icon"
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
              aria-label="WhatsApp Amal Shaju"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={site.github}
              data-track-event="github_click"
              data-track-label="footer_github_icon"
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
              aria-label="GitHub profile"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Pages</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-slate-300 transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
              {site.location}
            </li>
            <li>
              <a href={`mailto:${site.email}`} data-track-event="email_click" data-track-label="footer_email" className="transition hover:text-white">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.whatsapp} data-track-event="whatsapp_click" data-track-label="footer_whatsapp" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                WhatsApp: {site.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-slate-500">
        <p>© 2026 {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
