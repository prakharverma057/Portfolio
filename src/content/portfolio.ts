import projectsData from "./data/projects.json";
import eventsData from "./data/events.json";
import experiencesData from "./data/experiences.json";
import certificatesData from "./data/certificates.json";
import profileData from "./data/profile.json";

export interface PortfolioDetailSection {
  eyebrow: string;
  title: string;
  body: string;
  bullets?: string[];
}

export interface PortfolioMetric {
  label: string;
  value: string;
}

export interface PortfolioLink {
  label: string;
  href: string;
}

export interface CaseStudyContent {
  slug: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  demo?: string;
  challenge: string;
  impact: string;
  summary: string;
  metrics: PortfolioMetric[];
  detailSections: PortfolioDetailSection[];
  links?: PortfolioLink[];
}

export interface ProjectContent {
  slug: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  demo?: string;
  summary: string;
  metrics: PortfolioMetric[];
  detailSections: PortfolioDetailSection[];
  links?: PortfolioLink[];
}

export interface EventContent {
  slug: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  summary: string;
  metrics: PortfolioMetric[];
  detailSections: PortfolioDetailSection[];
  links?: PortfolioLink[];
}

export interface ExperienceContent {
  slug: string;
  id?: number;
  title: string;
  company: string;
  period: string;
  description: string;
  summary: string;
  metrics: PortfolioMetric[];
  detailSections: PortfolioDetailSection[];
  links?: PortfolioLink[];
}

export interface CertificateContent {
  title: string;
  issuer: string;
  date?: string;
  url?: string;
  image?: string;
}

export interface ProfileContent {
  name: string;
  availability: string;
  headline: string;
  headlineConnector?: string;
  headlineHighlight?: string;
  intro: string;
  stats: { value: string; label: string }[];
  resumeUrl?: string;
  email: string;
  linkedin?: string;
  github?: string;
}

// Content lives in src/content/data/*.json and is edited through the
// Pages CMS editor (see .pages.yml) — no code changes needed.

// Editor-saved JSON may leave optional lists empty/null — normalise so the
// UI can always .map() safely.
const ARRAY_KEYS = ["tech", "metrics", "detailSections", "links"] as const;
const list = <T,>(data: { items?: unknown[] | null }) =>
  (data.items ?? []).filter(Boolean).map((raw) => {
    const item = { ...(raw as Record<string, unknown>) };
    for (const key of ARRAY_KEYS) if (!Array.isArray(item[key])) item[key] = [];
    if (Array.isArray(item.detailSections))
      item.detailSections = (item.detailSections as Record<string, unknown>[]).map(
        (s) => ({ ...s, bullets: Array.isArray(s?.bullets) ? s.bullets : undefined }),
      );
    for (const [k, v] of Object.entries(item)) if (v === null || v === "") delete item[k];
    return item as T;
  });

export const caseStudies: CaseStudyContent[] = [];
export const projects = list<ProjectContent>(projectsData);
export const events = list<EventContent>(eventsData);
/** Newest first — the order they appear in the editor is the order on the site. */
export const experiences = list<ExperienceContent>(experiencesData);
export const certificates = list<CertificateContent>(certificatesData);
export const profile = {
  ...(profileData as ProfileContent),
  stats: (profileData as ProfileContent).stats ?? [],
};

/** Section numbers shift by one when the Certificates section is shown. */
const shift = certificates.length > 0 ? 1 : 0;
export const sectionNo = (n: number) => String(n + shift).padStart(2, "0");
