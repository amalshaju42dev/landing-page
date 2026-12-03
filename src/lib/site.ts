export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://amalshaju42dev.github.io/landing-page";

export const site = {
  name: "Amal Shaju",
  brand: "Amal Digital",
  role: "Digital Marketer | SEO Specialist | Meta Ads Strategist",
  location: "Kannur, Kerala, India",
  email: "amalshaju420@gmail.com",
  phoneDisplay: "+91 81388 01271",
  whatsapp: "https://wa.me/918138801271",
  linkedin: "",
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
  return new URL(path, siteUrl).toString();
}
