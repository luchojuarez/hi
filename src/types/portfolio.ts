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

/** Featured side project with banner image; add entries in `src/data/sideProjects.ts`. */
export type SideProject = {
  title: string;
  /** Short pitch (~280 chars); one “tweet” of context. */
  summary: string;
  /** Path under `public/`, e.g. `side-projects/foo.png`. */
  bannerImage: string;
  githubUrl: string;
  /** Hosted app URL when there is one; omit for repo-only projects. */
  demoUrl?: string;
  tech?: string[];
};

export type SkillGroup = {
  group: string;
  items: string[];
};
