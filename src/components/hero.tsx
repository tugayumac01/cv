"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Download, FolderGit2, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Lang } from "@/lib/i18n";
import { SiteConfig } from "@/lib/site-config";

type HeroProps = {
  lang: Lang;
  config: SiteConfig;
};

export function Hero({ lang, config }: HeroProps) {
  const copy = config.t[lang].hero;

  return (
    <section id="home" className="relative overflow-hidden pt-28">
      <div className="absolute inset-0 -z-10">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="hero-grid" />
      </div>

      <div className="mx-auto grid w-[min(1120px,92vw)] gap-10 py-20 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-200">
            <span className="size-1.5 rounded-full bg-cyan-300" /> {copy.availability}
          </p>

          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            {config.personalInfo.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-zinc-200 md:text-xl">{copy.title}</p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300">{copy.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              {copy.ctaProjects}
              <ArrowRight className="size-4" />
            </a>
            <a href="#contact" className="btn-secondary">
              {copy.ctaContact}
            </a>
            <a href="/Huseyin-Tugay-Umac-CV.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
              <Download className="size-4" />
              {copy.ctaDownloadCv}
            </a>
            <Link href="/blog" className="btn-secondary">
              <BookOpen className="size-4" />
              Blog
            </Link>
            <a href={config.personalInfo.github} target="_blank" rel="noreferrer" className="btn-secondary">
              <FolderGit2 className="size-4" /> GitHub
            </a>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-card p-6"
          aria-label="Developer summary card"
        >
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm font-medium text-zinc-200">{copy.profileCard}</p>
            <span className="rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2.5 py-1 text-xs text-emerald-200">
              {copy.active}
            </span>
          </div>

          <div className="space-y-4 text-sm text-zinc-300">
            <p>{copy.summary}</p>
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-cyan-300" />
                {config.personalInfo.location}
              </p>
              <p className="inline-flex items-center gap-2">
                <Mail className="size-4 text-cyan-300" />
                {config.personalInfo.email}
              </p>
              <p className="inline-flex items-center gap-2">
                <Phone className="size-4 text-cyan-300" />
                {config.personalInfo.phone}
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
