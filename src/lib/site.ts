const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://amalshaju42dev.github.io/landing-page";

export const siteUrl = configuredSiteUrl.replace(/\/+$/, "");

export const site = {
  name: "Amal Shaju",
  brand: "Amal Digital",
  role: "Digital Marketer | SEO Specialist | Meta Ads Strategist",
  location: "Kannur, Kerala, India",
  email: "amalshaju420@gmail.com",
  phoneDisplay: "+91 81388 01271",
  whatsapp: "https://wa.me/918138801271",
  linkedin: "https://www.linkedin.com/in/amal-shaju-318a8b36b/",
  github: "https://github.com/amalshaju42dev",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
] as const;

export function absoluteUrl(path = "/") {
  const base = new URL(siteUrl);
  const basePath = base.pathname === "/" ? "" : base.pathname.replace(/\/+$/, "");
  const cleanPath = path.replace(/^\/+/, "");
  return new URL(`${basePath}/${cleanPath}`, base.origin).toString();
}
