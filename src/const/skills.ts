import skillsData from "../content/data/skills.json";

export interface Skill {
  name: string;
  /** Product | Leadership | Engineering (shown as "Technology") */
  category: string;
  description: string;
  logo?: string;
  accentColor?: string;
}

export const technologies = ((skillsData.items ?? []) as Skill[]).filter(
  (s) => s && s.name,
);
