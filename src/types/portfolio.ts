export type SocialLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  summary: string;
  about: string;
  email: string;
  imageUrl?: string;
  resumeFile: string;
  socialLinks: SocialLink[];
};

export type Experience = {
  role: string;
  company: string;
  companyImageUrl?: string;
  period: string;
  description: string;
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
};

export type SkillGroup = {
  group: string;
  items: string[];
};
