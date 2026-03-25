"use client";

import { FormEvent, useState } from "react";
import { Download, FolderGit2, Mail, Phone, Send } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Lang } from "@/lib/i18n";
import { SiteConfig } from "@/lib/site-config";

type ContactProps = {
  lang: Lang;
  config: SiteConfig;
};

type SubmitState = "idle" | "loading" | "success" | "error";

export function Contact({ lang, config }: ContactProps) {
  const copy = config.t[lang].contact;
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const whatsappNumber = config.personalInfo.phone.replace(/\D/g, "");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setSubmitState("error");
      return;
    }

    setSubmitState("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setSubmitState("error");
        return;
      }

      event.currentTarget.reset();
      setSubmitState("success");
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <section id="contact" className="section-shell pb-28">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <Reveal>
        <div className="glass-card mx-auto max-w-5xl p-6 md:p-8">
          <div className="grid gap-4 md:grid-cols-4">
            <a href={`mailto:${config.personalInfo.email}`} className="contact-card">
              <Mail className="size-5 text-cyan-300" />
              <p className="mt-4 text-sm text-zinc-300">{copy.labels.email}</p>
              <p className="mt-1 break-all text-base font-medium text-white">{config.personalInfo.email}</p>
            </a>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <Phone className="size-5 text-cyan-300" />
              <p className="mt-4 text-sm text-zinc-300">{copy.labels.phone}</p>
              <p className="mt-1 text-base font-medium text-white">{config.personalInfo.phone}</p>
            </a>

            <a href={config.personalInfo.github} target="_blank" rel="noreferrer" className="contact-card">
              <FolderGit2 className="size-5 text-cyan-300" />
              <p className="mt-4 text-sm text-zinc-300">{copy.labels.github}</p>
              <p className="mt-1 text-base font-medium text-white">tugayumac01</p>
            </a>

            <a href="/Huseyin-Tugay-Umac-CV.pdf" target="_blank" rel="noreferrer" className="contact-card">
              <Download className="size-5 text-cyan-300" />
              <p className="mt-4 text-sm text-zinc-300">CV</p>
              <p className="mt-1 text-base font-medium text-white">{copy.cvButton}</p>
            </a>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">{copy.form.title}</p>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-zinc-300">
                <span>{copy.form.name}</span>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/70"
                />
              </label>

              <label className="space-y-2 text-sm text-zinc-300">
                <span>{copy.form.email}</span>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/70"
                />
              </label>
            </div>

            <label className="space-y-2 text-sm text-zinc-300">
              <span>{copy.form.message}</span>
              <textarea
                name="message"
                rows={5}
                required
                className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/70"
              />
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" className="btn-primary" disabled={submitState === "loading"}>
                <Send className="size-4" />
                {submitState === "loading" ? copy.form.sending : copy.form.submit}
              </button>

              {submitState === "success" ? <p className="text-sm text-emerald-300">{copy.form.success}</p> : null}
              {submitState === "error" ? <p className="text-sm text-rose-300">{copy.form.error}</p> : null}
            </div>
          </form>

          <p className="mt-7 text-center text-sm text-zinc-300">{copy.endText}</p>
        </div>
      </Reveal>
    </section>
  );
}
