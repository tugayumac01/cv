"use client";

import { Lang } from "@/lib/i18n";
import { SiteConfig } from "@/lib/site-config";

type FooterProps = {
  lang: Lang;
  config: SiteConfig;
};

export function Footer({ lang, config }: FooterProps) {
  const copy = config.t[lang].footer;

  return (
    <footer className="border-t border-white/10 py-6">
      <div className="mx-auto flex w-[min(1120px,92vw)] flex-col items-center justify-between gap-2 text-sm text-zinc-400 md:flex-row">
        <p>{config.personalInfo.name}</p>
        <p>
          © {new Date().getFullYear()} {copy.rights}
        </p>
      </div>
    </footer>
  );
}
