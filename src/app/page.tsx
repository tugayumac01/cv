"use client";

import { type ReactElement, useEffect, useMemo, useState } from "react";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Lang } from "@/lib/i18n";
import { cloneDefaultSiteConfig, SiteConfig } from "@/lib/site-config";

export default function Home() {
  const [config, setConfig] = useState<SiteConfig>(() => cloneDefaultSiteConfig());
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === "undefined") {
      return "en";
    }
    const stored = window.localStorage.getItem("portfolio-lang");
    return stored === "tr" ? "tr" : "en";
  });

  useEffect(() => {
    window.localStorage.setItem("portfolio-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    void (async () => {
      const response = await fetch("/api/site-config", { cache: "no-store" });
      if (!response.ok) {
        return;
      }
      const json = (await response.json()) as { config?: SiteConfig };
      if (json.config) {
        setConfig(json.config);
      }
    })();
  }, []);

  const sectionComponents = useMemo(
    () => ({
      home: <Hero lang={lang} config={config} />,
      about: <About lang={lang} config={config} />,
      skills: <Skills lang={lang} config={config} />,
      experience: <Experience lang={lang} config={config} />,
      projects: <Projects lang={lang} config={config} />,
      education: <Education lang={lang} config={config} />,
      contact: <Contact lang={lang} config={config} />,
    }),
    [config, lang],
  );

  const renderedSections = useMemo(
    () =>
      config.sectionLayout
        .filter((item) => item.enabled)
        .map((item) => ({ id: item.id, element: sectionComponents[item.id as keyof typeof sectionComponents] }))
        .filter((item): item is { id: string; element: ReactElement } => Boolean(item.element)),
    [config.sectionLayout, sectionComponents],
  );

  const navbarConfig = useMemo(() => {
    const defaults = cloneDefaultSiteConfig();
    const navMap = new Map(config.navItems.map((item) => [item.id, item]));
    const orderedNavItems = config.sectionLayout
      .filter((item) => item.enabled && item.id !== "home")
      .map((item) => navMap.get(item.id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));

    return {
      ...config,
      navItems: orderedNavItems.length ? orderedNavItems : defaults.navItems,
    };
  }, [config]);

  return (
    <>
      <Navbar lang={lang} setLang={setLang} config={navbarConfig} />
      <main>
        {renderedSections.map((item) => (
          <div key={item.id}>{item.element}</div>
        ))}
      </main>
      <Footer lang={lang} config={config} />
    </>
  );
}
