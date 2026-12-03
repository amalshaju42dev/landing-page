"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0b0b16] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-violet-400/70 focus:ring-2 focus:ring-violet-500/20";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    trackEvent("contact_form_submit_preview", { form_backend_connected: false });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-300" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-semibold text-white">Thank you for reaching out</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          This portfolio form is currently a front-end preview and does not send messages yet. Connect
          a form service or email workflow to deliver submissions, then this confirmation can become
          a real notification flow.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/5"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:p-8"
      aria-label="Contact form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Name</span>
          <input name="name" type="text" required className={inputClass} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Email</span>
          <input
            name="email"
            type="email"
            required
            className={inputClass}
            placeholder="you@company.com"
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-slate-200">Subject</span>
        <input
          name="subject"
          type="text"
          required
          className={inputClass}
          placeholder="SEO, Meta Ads, strategy, or website optimization"
        />
      </label>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-slate-200">Message</span>
        <textarea
          name="message"
          required
          rows={6}
          className={`${inputClass} resize-y`}
          placeholder="Tell me about your business and the growth challenge you want to solve."
        />
      </label>

      <p className="mt-5 text-sm leading-6 text-slate-400">
        Preview only: this form does not send messages yet.
      </p>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:from-violet-500 hover:to-blue-500 sm:w-auto"
      >
        Start a Conversation
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
