"use client";

import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Lang } from "@/lib/i18n";
import { SiteConfig } from "@/lib/site-config";

type ExperienceProps = {
  lang: Lang;
  config: SiteConfig;
};

export function Experience({ lang, config }: ExperienceProps) {
  const copy = config.t[lang].experience;

  return (
    <section id="experience" className="section-shell">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <Reveal>
        <article className="surface-card relative p-7 md:p-8">
          <div className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-gradient-to-b from-cyan-300 via-blue-400 to-indigo-400" />
          <div className="ml-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-cyan-200">
              <BriefcaseBusiness className="size-3.5" />
              {copy.timeline}
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-white">{copy.role}</h3>
            <p className="mt-1 text-sm text-zinc-300">{copy.period}</p>

            <ul className="mt-6 space-y-3">
              {copy.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-zinc-200">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
