import type { ColorGi } from "@/lib/kimono";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  /** Color del kimono y del parche que lo representan en el perchero. */
  gi: ColorGi;
  parche: string;
  githubUrl?: string;
  liveUrl?: string;
  playUrl?: string;
  image?: string;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools" | "other";
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
