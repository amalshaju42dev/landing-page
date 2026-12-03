import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { absoluteUrl, site, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Amal Digital | Digital Marketer in Kannur",
    template: "%s | Amal Digital",
  },
  description:
    "Amal Shaju is a digital marketer in Kannur, Kerala focused on SEO, Meta Ads, and performance marketing for small businesses, startups, healthcare, real estate, education, and e-commerce brands.",
  keywords: [
    "Digital Marketer in Kannur",
    "Freelance Digital Marketer in Kerala",
    "SEO Specialist in Kannur",
    "Meta Ads Specialist in Kerala",
    "Digital Marketing Services in Kannur",
    "Performance Marketing",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.brand,
    title: "Amal Digital | Digital Marketer in Kannur",
    description:
      "SEO, Meta Ads, and performance marketing for businesses that need measurable online growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amal Digital | Digital Marketer in Kannur",
    description:
      "SEO, Meta Ads, and performance marketing for businesses that need measurable online growth.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: site.name,
      url: siteUrl,
      image: absoluteUrl("/images/amal-portrait.jpg"),
      jobTitle: site.role,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kannur",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      knowsAbout: [
        "Search Engine Optimization",
        "Meta Ads",
        "Performance Marketing",
        "Digital Marketing Strategy",
        "Website Optimization",
      ],
      sameAs: [site.github, site.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.brand,
      description: metadata.description,
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: site.brand,
      url: siteUrl,
      image: absoluteUrl("/images/amal-workspace.jpg"),
      founder: { "@id": `${siteUrl}/#person` },
      areaServed: {
        "@type": "City",
        name: "Kannur, Kerala, India",
      },
      serviceType: ["SEO", "Meta Ads Management", "Digital Marketing Strategy", "Website Optimization"],
      description:
        "Digital marketing services for businesses seeking online visibility, qualified traffic, and lead generation.",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink font-sans text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
