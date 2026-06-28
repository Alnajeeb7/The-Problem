export type Priority = "critical" | "high" | "elevated";

export interface Problem {
  category: string;
  score: number;
  priority: Priority;
  title: string;
  desc: string;
  countries: number;
  affected: string;
}

export interface Expert {
  initials: string;
  name: string;
  role: string;
  institution: string;
}

export interface FrameworkDimension {
  icon: string;
  title: string;
  desc: string;
  score: number;
}

export interface TimelineItem {
  year: string;
  title: string;
  desc: string;
}

export interface Stat {
  num: string;
  label: string;
}
