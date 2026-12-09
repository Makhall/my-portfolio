import type { SiteConfig } from "@/types/content";

export const site: SiteConfig = {
  name: "Siddiq Makhalli",
  firstName: "Siddiq",
  role: "Data Analyst",
  initials: "SQM",
  wordmark: "siddiq.makhalli",
  email: "siddiq.makhalli17@outlook.com",
  location: "Jakarta, Indonesia",
  timezone: "GMT+7",
  availability: "Available for work",
  availabilityShort: "Available for work",
  description:
    "Data Analyst & Mathematician specializing in building scalable ETL pipelines and clear visualizations.",
  tagline: "Analyzing to Understand. Understanding to Impact.",
  headline: {
    lineOne: "Analyzing to Understand.",
    lineTwo: "Understanding to Impact.",
  },
  roles: [
    "Data Analyst",
    "ETL Developer",
    "Data Visualization",
    "Problem Solver",
    "Data Enthusiast",
  ],
  introLead: "Data Analyst & Mathematician",
  introRest:
    " specializing in building scalable ETL pipelines and clear visualizations.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://siddiq-makhalli.vercel.app",
  resume: "/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/Makhall" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/makhall/" },
    { label: "Resume", href: "/resume.pdf" },
  ],
  stats: [
    { value: 4, label: "projects shipped" },
    { value: 3, suffix: "+", label: "years in data" },
    { value: 6, label: "certifications" },
  ],
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
