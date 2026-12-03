export type ProjectStatus =
  | "Client project"
  | "Internship experience"
  | "Practical project"
  | "Independent case study";

export const positioning =
  "I help businesses improve their online visibility, attract the right audience, and generate quality leads through SEO and paid advertising.";

export const services = [
  {
    title: "Search Engine Optimization (SEO)",
    summary:
      "Practical SEO for businesses that want qualified organic visibility without empty promises.",
    deliverables: [
      "Keyword Research",
      "Competitor Analysis",
      "On-Page SEO",
      "Technical SEO",
      "Content Optimization",
      "Local SEO",
    ],
  },
  {
    title: "Meta Ads Management",
    summary:
      "Campaign planning and optimization for lead generation, awareness, and audience testing on Meta platforms.",
    deliverables: [
      "Campaign Strategy",
      "Audience Research",
      "Campaign Setup",
      "Creative Testing",
      "Lead Generation",
      "Campaign Optimization",
    ],
  },
  {
    title: "Digital Marketing Strategy",
    summary:
      "Research-led planning that connects market insight, customer intent, and funnel decisions.",
    deliverables: [
      "Market Research",
      "Competitor Research",
      "Customer Research",
      "Marketing Funnel Planning",
    ],
  },
  {
    title: "Website Optimization",
    summary:
      "Conversion-aware improvements for WordPress sites, landing pages, and core user journeys.",
    deliverables: [
      "WordPress",
      "Landing Page Optimization",
      "Conversion Rate Optimization Fundamentals",
    ],
  },
] as const;

export const projects = [
  {
    title: "Senora Suites",
    industry: "Hospitality",
    focus: "SEO",
    status: "Client project" as ProjectStatus,
    overview:
      "A hospitality website SEO project focused on improving search visibility for a property serving travellers in the Kannur region.",
    challenge:
      "The site needed clearer search intent alignment, stronger page structure, and better technical foundations for local discovery.",
    objective:
      "Improve organic discoverability for relevant hospitality searches and create a cleaner path for users to understand the property offering.",
    research: [
      "Search intent research",
      "Keyword research",
      "Competitor and local hospitality search review",
    ],
    strategy: [
      "Map service and location intent to page sections",
      "Prioritize hospitality keywords with realistic beginner-level scope",
      "Improve crawlability, internal links, and snippet quality",
    ],
    tools: ["Google Search Console", "SEMrush", "WordPress"],
    workCompleted: [
      "Search intent research",
      "Keyword research",
      "Meta titles and descriptions",
      "Heading hierarchy review",
      "Image ALT optimization",
      "URL optimization",
      "Internal linking improvements",
    ],
    results:
      "Verified traffic, ranking, lead, or revenue metrics are not published here yet. This page documents the work scope only.",
  },
  {
    title: "Million Ads",
    industry: "Advertising / Marketing",
    focus: "SEO and Meta Ads",
    status: "Practical project" as ProjectStatus,
    overview:
      "A marketing-business project combining SEO planning with engagement and awareness campaign thinking.",
    challenge:
      "The project required connecting organic search opportunities with paid social campaign structure without overstating performance claims.",
    objective:
      "Build a practical campaign planning foundation and content direction for awareness and engagement activities.",
    research: [
      "Audience and campaign objective review",
      "SEO topic and keyword exploration",
      "Content angle mapping for awareness campaigns",
    ],
    strategy: [
      "Separate SEO content opportunities from paid campaign objectives",
      "Plan awareness and engagement campaign structure",
      "Align content themes with funnel stage and audience intent",
    ],
    tools: ["Meta Business Suite", "Google Search Console", "Canva"],
    workCompleted: [
      "SEO activities",
      "Engagement and awareness campaign planning",
      "Content strategy",
    ],
    results:
      "No verified campaign performance metrics are published here yet. This entry is presented as practical project work, not a result claim.",
  },
  {
    title: "Acodez",
    industry: "Digital Marketing Agency",
    focus: "SEO internship",
    status: "Internship experience" as ProjectStatus,
    overview:
      "SEO internship exposure inside a digital marketing agency environment, supporting client-facing SEO work and reporting basics.",
    challenge:
      "Agency work requires consistent keyword hygiene, clean technical checks, and clear reporting for multiple client contexts.",
    objective:
      "Support SEO delivery through research, on-page review, technical basics, and reporting discipline.",
    research: [
      "Keyword research support",
      "Competitor analysis support",
      "On-page and off-page SEO review",
      "Technical SEO basics",
    ],
    strategy: [
      "Organize keyword and competitor findings into reusable project notes",
      "Apply on-page and technical checks consistently across client sites",
      "Document activity for reporting and review",
    ],
    tools: ["SEMrush", "Google Search Console", "Google Analytics 4", "WordPress"],
    workCompleted: [
      "Keyword research",
      "Competitor analysis",
      "On-page SEO",
      "Off-page SEO",
      "Technical SEO basics",
      "SEO reporting",
      "Outreach",
    ],
    results:
      "Internship activities are listed as work experience. Specific client metrics are not published here without verified approval.",
  },
  {
    title: "Tooth Petals",
    industry: "Dental / Healthcare",
    focus: "SEO project",
    status: "Independent case study" as ProjectStatus,
    overview:
      "A dental and healthcare SEO project focused on service-page planning, keyword mapping, and search intent analysis.",
    challenge:
      "Healthcare search requires careful intent mapping because users may be researching symptoms, services, location, or providers.",
    objective:
      "Create a clearer SEO structure for dental service discovery and identify practical website optimization opportunities.",
    research: [
      "Keyword mapping",
      "Service-page planning",
      "Search intent analysis",
      "Website optimization opportunity review",
    ],
    strategy: [
      "Group keywords by patient intent rather than search volume alone",
      "Plan service pages around clear dental topics",
      "Prioritize trust, clarity, and local relevance in page structure",
    ],
    tools: ["Google Search Console", "SEMrush", "WordPress"],
    workCompleted: [
      "Keyword mapping",
      "Service-page planning",
      "Search intent analysis",
      "Website optimization opportunities",
    ],
    results:
      "No verified rankings, traffic, appointment, or revenue results are published here yet.",
  },
] as const;

export const skillCategories = [
  {
    title: "SEO",
    skills: [
      "Keyword Research",
      "On-Page SEO",
      "Technical SEO",
      "Off-Page SEO",
      "Local SEO",
      "Competitor Analysis",
    ],
  },
  {
    title: "Paid Advertising",
    skills: [
      "Meta Ads Manager",
      "Campaign Structure",
      "Audience Targeting",
      "Lead Generation",
      "Creative Testing",
      "Campaign Optimization",
    ],
  },
  {
    title: "Analytics",
    skills: [
      "Google Analytics 4",
      "Google Search Console",
      "Performance Reporting",
    ],
  },
  {
    title: "Tools",
    skills: ["SEMrush", "WordPress", "Canva", "Google Ads", "Meta Business Suite"],
  },
] as const;

export const timeline = [
  {
    title: "BCA Education",
    description: "Bachelor of Computer Applications foundation in technology, systems thinking, and problem solving.",
  },
  {
    title: "Digital Marketing Training – Aviv Academy",
    description: "Structured training across SEO, paid media, analytics, content, and performance marketing fundamentals.",
  },
  {
    title: "SEO Internship – Acodez",
    description: "Practical agency exposure to keyword research, competitor analysis, on-page and off-page SEO, technical basics, reporting, and outreach.",
  },
  {
    title: "Practical SEO and Meta Ads Projects",
    description: "Applied learning through client-style projects, campaign planning, and website optimization exercises.",
  },
  {
    title: "Continuous Learning in Performance Marketing",
    description: "Ongoing focus on measurable campaigns, funnel thinking, creative testing, and data-led optimization.",
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Research",
    description: "Understand the business, audience, competitors, search intent, and current performance gaps.",
  },
  {
    step: "02",
    title: "Strategy",
    description: "Prioritize the highest-impact SEO, paid, and website opportunities with clear objectives.",
  },
  {
    step: "03",
    title: "Execution",
    description: "Implement on-page, technical, campaign, content, and optimization work in a structured sequence.",
  },
  {
    step: "04",
    title: "Measurement",
    description: "Track meaningful signals with analytics, search console data, and campaign reporting.",
  },
  {
    step: "05",
    title: "Optimization",
    description: "Review results, remove weak assumptions, and improve the next cycle based on evidence.",
  },
] as const;

export const whyWorkWithMe = [
  {
    title: "Focused on measurable growth",
    description: "Work is organized around visibility, qualified traffic, leads, and clear business objectives.",
  },
  {
    title: "Honest about scope",
    description: "Services and project claims stay within current practical experience, with no invented metrics.",
  },
  {
    title: "Research before execution",
    description: "Keywords, competitors, search intent, and audience context guide the plan before changes are made.",
  },
  {
    title: "Beginner-friendly communication",
    description: "Complex marketing work is explained clearly so clients can follow decisions and next steps.",
  },
  {
    title: "Practical implementation",
    description: "Deliverables are designed to be actionable: page improvements, campaign structure, reports, and optimization tasks.",
  },
  {
    title: "Long-term learning mindset",
    description: "The approach stays current through continuous learning in SEO, Meta Ads, and performance marketing.",
  },
] as const;

export const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "The portfolio focuses on SEO, Meta Ads management, digital marketing strategy, and website optimization for small and medium businesses.",
  },
  {
    question: "Are the project results verified?",
    answer:
      "Only verified results are published. Where metrics are not available or approved, the project page describes the work completed instead of inventing numbers.",
  },
  {
    question: "Do you only work with businesses in Kannur?",
    answer:
      "The base is Kannur, Kerala, but remote work may be possible for suitable projects after a conversation about scope and requirements.",
  },
  {
    question: "Can you help a business that is just starting online?",
    answer:
      "Yes. The first step is usually to clarify the offer, audience, website baseline, and the most practical channel to start with.",
  },
  {
    question: "How should I start working together?",
    answer:
      "Use the contact page to share your business type, current marketing challenge, website if available, and the outcome you want to improve.",
  },
] as const;

export type Service = (typeof services)[number];
export type Project = (typeof projects)[number];
export type SkillCategory = (typeof skillCategories)[number];
export type TimelineItem = (typeof timeline)[number];
export type ProcessStep = (typeof process)[number];
export type WhyWorkItem = (typeof whyWorkWithMe)[number];
export type Faq = (typeof faqs)[number];
