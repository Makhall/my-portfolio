export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  firstName: string;
  role: string;
  initials: string;
  wordmark: string;
  email: string;
  location: string;
  timezone: string;
  availability: string;
  availabilityShort: string;
  description: string;
  tagline: string;
  headline: {
    lineOne: string;
    lineTwo: string;
  };
  roles: string[];
  introLead: string;
  introRest: string;
  url: string;
  resume: string;
  socials: SocialLink[];
  stats: Stat[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Capability = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  tags: string[];
  summary: string;
  impact: {
    value: string;
    label: string;
  };
  preview: string;
  previewAlt: string;
  href: string;
  externalUrl: string;
  year: string;
  role: string;
  stack: string[];
  caseStudy: {
    problem: string;
    approach: string[];
    outcome: string;
    reflection: string;
  };
};

export type ExperienceItem = {
  company: string;
  role: string;
  start: string;
  end: string;
  location: string;
  summary: string;
  tags: string[];
  current?: boolean;
};

export type EducationItem = {
  school: string;
  degree: string;
  period: string;
  location: string;
  highlights: string[];
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  href: string;
};
