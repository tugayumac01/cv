"use client";

import { BarChart3, Layers3, Rocket, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Lang } from "@/lib/i18n";
import { SiteConfig } from "@/lib/site-config";

const icons = [Layers3, Rocket, BarChart3, Sparkles];

type AboutProps = {
  lang: Lang;
  config: SiteConfig;
};

export function About({ lang, config }: AboutProps) {
  const copy = config.t[lang].about;

  return (
    <section id="about" className="section-shell">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {copy.strengths.map((item, index) => {
          const Icon = icons[index] ?? Sparkles;
          return (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="surface-card h-full p-5">
                <Icon className="mb-4 size-5 text-cyan-300" />
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-300">{item.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {copy.stats.map((item, index) => (
          <Reveal key={item.label} delay={0.1 + index * 0.05}>
            <article className="surface-card h-full p-5">
              <p className="text-2xl font-semibold text-white">{item.value}</p>
              <p className="mt-2 text-sm font-medium text-cyan-200">{item.label}</p>
              <p className="mt-3 text-sm text-zinc-300">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
