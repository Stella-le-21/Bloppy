// Content models for the serious.business clone sections.

export interface StatFact {
  number: string;
  description: string;
}

export interface ServiceCategory {
  name: string;
  description: string;
  items: string[];
  /** Background colour token for the category panel. */
  surface: "pink" | "lavender" | "yellow" | "white";
  image: string;
}

export interface WorkProject {
  client: string;
  tagline: string;
  disciplines: string;
  image: string;
}

export interface InsightArticle {
  title: string;
  category: string;
  image: string;
}

export interface ClientLogo {
  name: string;
}

export interface NavLink {
  label: string;
  href: string;
}
