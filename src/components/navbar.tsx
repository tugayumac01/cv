"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Lang } from "@/lib/i18n";
import { SiteConfig } from "@/lib/site-config";

type NavbarProps = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  config: SiteConfig;
};

export function Navbar({ lang, setLang, config }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const sectionIds = useMemo(() => config.navItems.map((item) => item.id), [config.navItems]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: [0.2, 0.35, 0.5, 0.75],
      },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = () => setIsOpen((prev) => !prev);
  const closeNav = () => setIsOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        isScrolled
          ? "border-white/15 bg-[#060b17]/92 shadow-[0_12px_40px_rgba(2,8,25,0.4)]"
          : "border-white/10 bg-[#070b16]/70"
      }`}
    >
      <div className="mx-auto flex h-16 w-[min(1120px,92vw)] items-center justify-between">
        <a href="#home" className="font-mono text-sm tracking-[0.2em] text-zinc-200">
          {config.personalInfo.name.toUpperCase()}
        </a>

        <div className="hidden items-center gap-3 md:flex">
          <nav className="flex items-center gap-1" aria-label="Primary">
            {config.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link rounded-full px-4 py-2 text-sm transition ${
                  activeSection === item.id
                    ? "nav-link-active bg-white/12 text-white"
                    : "text-zinc-300 hover:bg-white/8 hover:text-white"
                }`}
              >
                {config.navLabels[lang][item.id]}
              </a>
            ))}
          </nav>

          <Link href="/blog" className="btn-secondary !px-3 !py-1.5 !text-xs">
            Blog
          </Link>
          <Link href="/admin" className="btn-secondary !px-3 !py-1.5 !text-xs">
            Admin
          </Link>

          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "tr" : "en")}
            className="rounded-full border border-cyan-300/35 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold tracking-[0.08em] text-cyan-100 transition hover:bg-cyan-300/20"
            aria-label="Change language"
          >
            {lang === "en" ? "TR" : "EN"}
          </button>
        </div>

        <button
          type="button"
          onClick={handleNav}
          className="inline-flex rounded-md border border-white/10 p-2 text-zinc-200 md:hidden"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-[#090f1d] md:hidden">
          <nav className="mx-auto flex w-[min(1120px,92vw)] flex-col py-3" aria-label="Mobile">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "tr" : "en")}
              className="mb-2 w-fit rounded-md border border-cyan-300/35 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold tracking-[0.08em] text-cyan-100"
            >
              {lang === "en" ? "Türkçe" : "English"}
            </button>

            <Link
              href="/blog"
              onClick={closeNav}
              className="rounded-md px-3 py-2 text-sm text-zinc-300 hover:bg-white/8 hover:text-white"
            >
              Blog
            </Link>
            <Link
              href="/admin"
              onClick={closeNav}
              className="rounded-md px-3 py-2 text-sm text-zinc-300 hover:bg-white/8 hover:text-white"
            >
              Admin
            </Link>

            {config.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeNav}
                className={`rounded-md px-3 py-2 text-sm transition ${
                  activeSection === item.id
                    ? "bg-white/10 text-white"
                    : "text-zinc-300 hover:bg-white/8 hover:text-white"
                }`}
              >
                {config.navLabels[lang][item.id]}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
