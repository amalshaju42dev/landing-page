# Amal Digital Portfolio

Premium personal portfolio website for Amal Shaju, a digital marketer in Kannur, Kerala.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide icons
- Framer Motion

## Pages

- `/` Home
- `/about` About
- `/services` Services
- `/projects` Projects / case studies
- `/skills` Skills & tools
- `/contact` Contact

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` for local development, or set the same variables in Vercel for production.

```bash
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
```

- `NEXT_PUBLIC_SITE_URL` controls canonical URLs, sitemap, robots.txt, Open Graph URLs, and structured-data URLs. Set it to the final production domain before building/deploying.
- `NEXT_PUBLIC_GTM_ID` loads Google Tag Manager when set. If you use GTM, configure GA4 inside GTM and leave `NEXT_PUBLIC_GA_MEASUREMENT_ID` empty to avoid duplicate page views.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` loads GA4 directly only when `NEXT_PUBLIC_GTM_ID` is empty.
- Rebuild/redeploy after changing these values because `NEXT_PUBLIC_*` variables are inlined at build time.

## Notes

- Project results are intentionally limited to verified information.
- The contact form is a front-end preview until a form backend or email service is connected.
