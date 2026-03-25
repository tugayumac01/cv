import {
  coreSkills,
  education,
  languages,
  navItems,
  personalInfo,
  projects,
  skillGroups,
} from "@/lib/data";
import { navLabels, projectLocale, t } from "@/lib/i18n";

export const defaultSiteConfig = {
  personalInfo,
  navItems,
  coreSkills,
  skillGroups,
  projects,
  education,
  languages,
  navLabels,
  t,
  projectLocale,
  sectionLayout: [
    { id: "home", label: "Hero", enabled: true },
    { id: "about", label: "About", enabled: true },
    { id: "skills", label: "Skills", enabled: true },
    { id: "experience", label: "Experience", enabled: true },
    { id: "projects", label: "Projects", enabled: true },
    { id: "education", label: "Education", enabled: true },
    { id: "contact", label: "Contact", enabled: true },
  ],
  seo: {
    siteUrl: "https://tugayumac.dev",
    title: "Hüseyin Tugay Umaç | Full-Stack Developer",
    description:
      "Premium developer portfolio of Hüseyin Tugay Umaç, a backend-focused Full-Stack Developer specialized in Laravel, web systems, and automation.",
    keywords: [
      "Hüseyin Tugay Umaç",
      "Full-Stack Developer",
      "Laravel Developer",
      "Symfony Developer",
      "Backend Developer",
      "Next.js Portfolio",
      "Freelance Developer",
    ],
    ogTitle: "Hüseyin Tugay Umaç | Full-Stack Developer",
    ogDescription:
      "Backend-focused Full-Stack Developer building Laravel-powered web systems, automation tools, and scalable applications.",
    twitterTitle: "Hüseyin Tugay Umaç | Full-Stack Developer",
    twitterDescription:
      "Backend-focused Full-Stack Developer building Laravel-powered web systems, automation tools, and scalable applications.",
  },
} as const;

type WidenLiteral<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T;

type DeepWritableConfig<T> = T extends ReadonlyArray<infer U>
  ? DeepWritableConfig<U>[]
  : T extends object
    ? { -readonly [K in keyof T]: DeepWritableConfig<WidenLiteral<T[K]>> }
    : WidenLiteral<T>;

export type SiteConfig = DeepWritableConfig<typeof defaultSiteConfig>;

export function cloneDefaultSiteConfig(): SiteConfig {
  return JSON.parse(JSON.stringify(defaultSiteConfig)) as SiteConfig;
}
