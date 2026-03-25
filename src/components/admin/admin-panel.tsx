"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { SiteConfig, cloneDefaultSiteConfig } from "@/lib/site-config";

type DeepWritable<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends ReadonlyArray<infer U>
    ? DeepWritable<U>[]
    : T extends object
      ? { -readonly [K in keyof T]: DeepWritable<T[K]> }
      : T;

type EditableSiteConfig = DeepWritable<SiteConfig>;
type SkillGroup = EditableSiteConfig["skillGroups"][number];
type ProjectItem = EditableSiteConfig["projects"][number];
type AboutStrength = EditableSiteConfig["t"]["en"]["about"]["strengths"][number];
type EducationItem = EditableSiteConfig["education"][number];
type LanguageItem = EditableSiteConfig["languages"][number];
type SectionLayoutItem = EditableSiteConfig["sectionLayout"][number];

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
  publishedAt: string;
  updatedAt: string;
};

type EditorState = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string;
  published: boolean;
};

const initialEditor: EditorState = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  tags: "",
  published: true,
};

function toEditableSiteConfig(config: SiteConfig): EditableSiteConfig {
  return config as unknown as EditableSiteConfig;
}

function toLines(value: string[]): string {
  return value.join("\n");
}

function fromLines(value: string): string[] {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function AdminPanel() {
  const router = useRouter();

  const [tab, setTab] = useState<"blog" | "site">("blog");
  const [siteMode, setSiteMode] = useState<"guided" | "json">("guided");

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [editor, setEditor] = useState<EditorState>(initialEditor);
  const [blogStatus, setBlogStatus] = useState("Loading posts...");

  const [siteConfigObj, setSiteConfigObj] = useState<EditableSiteConfig>(
    toEditableSiteConfig(cloneDefaultSiteConfig())
  );
  const [siteConfigText, setSiteConfigText] = useState("");
  const [siteStatus, setSiteStatus] = useState("Loading site config...");

  useEffect(() => {
    void (async () => {
      const response = await fetch("/api/admin/posts", { cache: "no-store" });
      if (!response.ok) {
        setBlogStatus("Could not load posts.");
        return;
      }
      const json = (await response.json()) as { posts?: BlogPost[] };
      setPosts(json.posts ?? []);
      setBlogStatus("");
    })();

    void (async () => {
      const response = await fetch("/api/admin/site-config", { cache: "no-store" });
      if (!response.ok) {
        setSiteStatus("Could not load site config.");
        const defaults = toEditableSiteConfig(cloneDefaultSiteConfig());
        setSiteConfigObj(defaults);
        setSiteConfigText(JSON.stringify(defaults, null, 2));
        return;
      }
      const json = (await response.json()) as { config?: SiteConfig };
      const nextConfig = toEditableSiteConfig(json.config ?? cloneDefaultSiteConfig());
      setSiteConfigObj(nextConfig);
      setSiteConfigText(JSON.stringify(nextConfig, null, 2));
      setSiteStatus("");
    })();
  }, []);

  const selectPost = (post: BlogPost) => {
    setSelectedSlug(post.slug);
    setEditor({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      tags: post.tags.join(", "),
      published: post.published,
    });
  };

  const onCreateNew = () => {
    setSelectedSlug(null);
    setEditor(initialEditor);
  };

  const onSubmitPost = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = {
      title: editor.title,
      slug: editor.slug,
      excerpt: editor.excerpt,
      content: editor.content,
      tags: editor.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      published: editor.published,
    };

    const isEdit = Boolean(selectedSlug);
    const endpoint = isEdit ? `/api/admin/posts/${selectedSlug}` : "/api/admin/posts";
    const method = isEdit ? "PATCH" : "POST";

    const response = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setBlogStatus("Save failed.");
      return;
    }

    const listResponse = await fetch("/api/admin/posts", { cache: "no-store" });
    const json = await listResponse.json();
    setPosts(json.posts ?? []);
    setBlogStatus("Saved successfully.");
    if (!isEdit) {
      setEditor(initialEditor);
    }
    router.refresh();
  };

  const onDeletePost = async () => {
    if (!selectedSlug) {
      return;
    }

    const response = await fetch(`/api/admin/posts/${selectedSlug}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      setBlogStatus("Delete failed.");
      return;
    }

    const listResponse = await fetch("/api/admin/posts", { cache: "no-store" });
    const json = await listResponse.json();
    setPosts(json.posts ?? []);
    setBlogStatus("Post deleted.");
    setSelectedSlug(null);
    setEditor(initialEditor);
    router.refresh();
  };

  const updateConfig = (updater: (draft: EditableSiteConfig) => void) => {
    setSiteConfigObj((prev) => {
      const next = structuredClone(prev);
      updater(next);
      setSiteConfigText(JSON.stringify(next, null, 2));
      return next;
    });
  };

  const onSaveSiteConfig = async () => {
    try {
      const parsed =
        siteMode === "json"
          ? toEditableSiteConfig(JSON.parse(siteConfigText) as SiteConfig)
          : siteConfigObj;
      const response = await fetch("/api/admin/site-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ config: parsed }),
      });

      if (!response.ok) {
        setSiteStatus("Save failed.");
        return;
      }

      setSiteStatus("Site config saved. Refresh the public page to see changes.");
      setSiteConfigObj(parsed);
      setSiteConfigText(JSON.stringify(parsed, null, 2));
      router.refresh();
    } catch {
      setSiteStatus("JSON parse error. Please fix formatting.");
    }
  };

  const onResetSiteConfig = () => {
    const defaults = toEditableSiteConfig(cloneDefaultSiteConfig());
    setSiteConfigObj(defaults);
    setSiteConfigText(JSON.stringify(defaults, null, 2));
    setSiteStatus("Default config loaded into editor. Save to apply.");
  };

  const onLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const projectCount = useMemo(() => siteConfigObj?.projects?.length ?? 0, [siteConfigObj]);

  return (
    <main className="mx-auto w-[min(1240px,94vw)] pb-16 pt-24">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Admin Panel</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Website CMS</h1>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("blog")}
            className={`btn-secondary ${tab === "blog" ? "!border-cyan-300/60" : ""}`}
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => setTab("site")}
            className={`btn-secondary ${tab === "site" ? "!border-cyan-300/60" : ""}`}
          >
            Site Settings
          </button>
          <button type="button" onClick={onLogout} className="btn-secondary">
            Logout
          </button>
        </div>
      </div>

      {tab === "blog" ? (
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.45fr]">
          <aside className="surface-card p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-zinc-200">Posts</p>
              <button type="button" onClick={onCreateNew} className="btn-secondary !px-3 !py-1 !text-xs">
                New Post
              </button>
            </div>
            <div className="max-h-[68vh] space-y-2 overflow-auto pr-1">
              {posts.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => selectPost(post)}
                  className={`w-full rounded-lg border px-3 py-2 text-left text-sm transition ${
                    selectedSlug === post.slug
                      ? "border-cyan-300/60 bg-cyan-300/10 text-white"
                      : "border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <p className="font-medium">{post.title}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.08em] text-zinc-400">/{post.slug}</p>
                </button>
              ))}
            </div>
          </aside>

          <section className="surface-card p-5 md:p-6">
            <form onSubmit={onSubmitPost} className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-zinc-300">
                  <span>Title</span>
                  <input
                    value={editor.title}
                    onChange={(event) => setEditor((prev) => ({ ...prev, title: event.target.value }))}
                    required
                    className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/70"
                  />
                </label>
                <label className="space-y-2 text-sm text-zinc-300">
                  <span>Slug</span>
                  <input
                    value={editor.slug}
                    onChange={(event) => setEditor((prev) => ({ ...prev, slug: event.target.value }))}
                    className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/70"
                  />
                </label>
              </div>

              <label className="space-y-2 text-sm text-zinc-300">
                <span>Excerpt</span>
                <textarea
                  rows={3}
                  value={editor.excerpt}
                  onChange={(event) => setEditor((prev) => ({ ...prev, excerpt: event.target.value }))}
                  required
                  className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/70"
                />
              </label>

              <label className="space-y-2 text-sm text-zinc-300">
                <span>Content</span>
                <textarea
                  rows={10}
                  value={editor.content}
                  onChange={(event) => setEditor((prev) => ({ ...prev, content: event.target.value }))}
                  required
                  className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/70"
                />
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-zinc-300">
                  <span>Tags (comma-separated)</span>
                  <input
                    value={editor.tags}
                    onChange={(event) => setEditor((prev) => ({ ...prev, tags: event.target.value }))}
                    className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/70"
                  />
                </label>

                <label className="mt-8 inline-flex items-center gap-3 text-sm text-zinc-300 md:mt-0">
                  <input
                    type="checkbox"
                    checked={editor.published}
                    onChange={(event) => setEditor((prev) => ({ ...prev, published: event.target.checked }))}
                    className="size-4 rounded border border-white/20 bg-black/30"
                  />
                  Published
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button type="submit" className="btn-primary">
                  {selectedSlug ? "Update Post" : "Create Post"}
                </button>
                {selectedSlug ? (
                  <button type="button" className="btn-secondary" onClick={onDeletePost}>
                    Delete Post
                  </button>
                ) : null}
                {blogStatus ? <p className="text-sm text-zinc-300">{blogStatus}</p> : null}
              </div>
            </form>
          </section>
        </div>
      ) : (
        <section className="surface-card p-5 md:p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSiteMode("guided")}
              className={`btn-secondary ${siteMode === "guided" ? "!border-cyan-300/60" : ""}`}
            >
              Guided Editor
            </button>
            <button
              type="button"
              onClick={() => setSiteMode("json")}
              className={`btn-secondary ${siteMode === "json" ? "!border-cyan-300/60" : ""}`}
            >
              JSON Editor
            </button>
            <button type="button" onClick={onSaveSiteConfig} className="btn-primary">
              Save Site Config
            </button>
            <button type="button" onClick={onResetSiteConfig} className="btn-secondary">
              Load Defaults
            </button>
            {siteStatus ? <p className="text-sm text-zinc-300">{siteStatus}</p> : null}
          </div>

          {siteMode === "guided" ? (
            <div className="grid gap-6">
              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Personal Info</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>Name</span>
                    <input
                      value={siteConfigObj.personalInfo.name}
                      onChange={(event) => updateConfig((d) => (d.personalInfo.name = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>Title</span>
                    <input
                      value={siteConfigObj.personalInfo.title}
                      onChange={(event) => updateConfig((d) => (d.personalInfo.title = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>Email</span>
                    <input
                      value={siteConfigObj.personalInfo.email}
                      onChange={(event) => updateConfig((d) => (d.personalInfo.email = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>Phone</span>
                    <input
                      value={siteConfigObj.personalInfo.phone}
                      onChange={(event) => updateConfig((d) => (d.personalInfo.phone = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>GitHub URL</span>
                    <input
                      value={siteConfigObj.personalInfo.github}
                      onChange={(event) => updateConfig((d) => (d.personalInfo.github = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Section Layout</h3>
                <p className="mb-4 text-sm text-zinc-300">
                  Toggle visibility and reorder homepage sections.
                </p>
                <div className="space-y-2">
                  {siteConfigObj.sectionLayout.map((section: SectionLayoutItem, index: number) => (
                    <div
                      key={`${section.id}-${index}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2"
                    >
                      <div className="min-w-[180px]">
                        <p className="text-sm font-medium text-white">{section.label}</p>
                        <p className="text-xs uppercase tracking-[0.08em] text-zinc-400">#{section.id}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateConfig((d) => {
                              d.sectionLayout[index].enabled = !d.sectionLayout[index].enabled;
                            })
                          }
                          className={`btn-secondary !px-3 !py-1 !text-xs ${
                            section.enabled ? "!border-cyan-300/60 text-cyan-100" : ""
                          }`}
                        >
                          {section.enabled ? "Visible" : "Hidden"}
                        </button>
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() =>
                            updateConfig((d) => {
                              if (index === 0) return;
                              const temp = d.sectionLayout[index - 1];
                              d.sectionLayout[index - 1] = d.sectionLayout[index];
                              d.sectionLayout[index] = temp;
                            })
                          }
                          className="btn-secondary !px-3 !py-1 !text-xs disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Up
                        </button>
                        <button
                          type="button"
                          disabled={index === siteConfigObj.sectionLayout.length - 1}
                          onClick={() =>
                            updateConfig((d) => {
                              if (index === d.sectionLayout.length - 1) return;
                              const temp = d.sectionLayout[index + 1];
                              d.sectionLayout[index + 1] = d.sectionLayout[index];
                              d.sectionLayout[index] = temp;
                            })
                          }
                          className="btn-secondary !px-3 !py-1 !text-xs disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Down
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Hero Copy (EN/TR)</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>EN Hero Title</span>
                    <input
                      value={siteConfigObj.t.en.hero.title}
                      onChange={(event) => updateConfig((d) => (d.t.en.hero.title = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>TR Hero Title</span>
                    <input
                      value={siteConfigObj.t.tr.hero.title}
                      onChange={(event) => updateConfig((d) => (d.t.tr.hero.title = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>EN Hero Description</span>
                    <textarea
                      rows={3}
                      value={siteConfigObj.t.en.hero.description}
                      onChange={(event) => updateConfig((d) => (d.t.en.hero.description = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>TR Hero Description</span>
                    <textarea
                      rows={3}
                      value={siteConfigObj.t.tr.hero.description}
                      onChange={(event) => updateConfig((d) => (d.t.tr.hero.description = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Core Skills</h3>
                <label className="space-y-2 text-sm text-zinc-300">
                  <span>One skill per line</span>
                  <textarea
                    rows={8}
                    value={toLines(siteConfigObj.coreSkills)}
                    onChange={(event) => updateConfig((d) => (d.coreSkills = fromLines(event.target.value)))}
                    className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 font-mono text-sm text-white"
                  />
                </label>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Additional Skill Groups</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {siteConfigObj.skillGroups.map((group: SkillGroup, index: number) => (
                    <label key={group.title + index} className="space-y-2 text-sm text-zinc-300">
                      <span>{group.title} (one per line)</span>
                      <textarea
                        rows={7}
                        value={toLines(group.items)}
                        onChange={(event) =>
                          updateConfig((d) => {
                            d.skillGroups[index].items = fromLines(event.target.value);
                          })
                        }
                        className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 font-mono text-sm text-white"
                      />
                    </label>
                  ))}
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Projects ({projectCount})</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateConfig((d) => {
                        d.projects.push({
                          title: "New Project",
                          description: "",
                          technologies: [],
                          type: "",
                          result: "",
                        });
                      })
                    }
                    className="btn-secondary !px-3 !py-1 !text-xs"
                  >
                    Add Project
                  </button>
                </div>

                <div className="space-y-4">
                  {siteConfigObj.projects.map((project: ProjectItem, index: number) => (
                    <div key={`${project.title}-${index}`} className="rounded-lg border border-white/10 bg-black/20 p-3">
                      <div className="mb-3 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            updateConfig((d) => {
                              d.projects.splice(index, 1);
                            })
                          }
                          className="btn-secondary !px-3 !py-1 !text-xs"
                        >
                          Remove
                        </button>
                      </div>

                      <div className="grid gap-3 md:grid-cols-2">
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>Title</span>
                          <input
                            value={project.title}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.projects[index].title = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>Type</span>
                          <input
                            value={project.type}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.projects[index].type = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="space-y-1 text-xs text-zinc-300 md:col-span-2">
                          <span>Description</span>
                          <textarea
                            rows={2}
                            value={project.description}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.projects[index].description = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="space-y-1 text-xs text-zinc-300 md:col-span-2">
                          <span>Result / Value</span>
                          <textarea
                            rows={2}
                            value={project.result}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.projects[index].result = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="space-y-1 text-xs text-zinc-300 md:col-span-2">
                          <span>Technologies (comma-separated)</span>
                          <input
                            value={project.technologies.join(", ")}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.projects[index].technologies = event.target.value
                                  .split(",")
                                  .map((x: string) => x.trim())
                                  .filter(Boolean);
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">About Strengths (EN/TR)</h3>
                <div className="space-y-4">
                  {siteConfigObj.t.en.about.strengths.map((item: AboutStrength, index: number) => (
                    <div key={`strength-${index}`} className="rounded-lg border border-white/10 bg-black/20 p-3">
                      <p className="mb-2 text-xs uppercase tracking-[0.12em] text-cyan-200">Strength #{index + 1}</p>
                      <div className="grid gap-3 md:grid-cols-2">
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>EN Title</span>
                          <input
                            value={siteConfigObj.t.en.about.strengths[index]?.title ?? ""}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.t.en.about.strengths[index].title = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>TR Title</span>
                          <input
                            value={siteConfigObj.t.tr.about.strengths[index]?.title ?? ""}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.t.tr.about.strengths[index].title = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>EN Description</span>
                          <textarea
                            rows={2}
                            value={siteConfigObj.t.en.about.strengths[index]?.description ?? ""}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.t.en.about.strengths[index].description = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>TR Description</span>
                          <textarea
                            rows={2}
                            value={siteConfigObj.t.tr.about.strengths[index]?.description ?? ""}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.t.tr.about.strengths[index].description = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Experience (EN/TR)</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>EN Section Title</span>
                    <input
                      value={siteConfigObj.t.en.experience.title}
                      onChange={(event) => updateConfig((d) => (d.t.en.experience.title = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>TR Section Title</span>
                    <input
                      value={siteConfigObj.t.tr.experience.title}
                      onChange={(event) => updateConfig((d) => (d.t.tr.experience.title = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>EN Role</span>
                    <input
                      value={siteConfigObj.t.en.experience.role}
                      onChange={(event) => updateConfig((d) => (d.t.en.experience.role = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>TR Role</span>
                    <input
                      value={siteConfigObj.t.tr.experience.role}
                      onChange={(event) => updateConfig((d) => (d.t.tr.experience.role = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>EN Period</span>
                    <input
                      value={siteConfigObj.t.en.experience.period}
                      onChange={(event) => updateConfig((d) => (d.t.en.experience.period = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>TR Period</span>
                    <input
                      value={siteConfigObj.t.tr.experience.period}
                      onChange={(event) => updateConfig((d) => (d.t.tr.experience.period = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>EN Highlights (one per line)</span>
                    <textarea
                      rows={6}
                      value={toLines(siteConfigObj.t.en.experience.highlights)}
                      onChange={(event) =>
                        updateConfig((d) => {
                          d.t.en.experience.highlights = fromLines(event.target.value);
                        })
                      }
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 font-mono text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>TR Highlights (one per line)</span>
                    <textarea
                      rows={6}
                      value={toLines(siteConfigObj.t.tr.experience.highlights)}
                      onChange={(event) =>
                        updateConfig((d) => {
                          d.t.tr.experience.highlights = fromLines(event.target.value);
                        })
                      }
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 font-mono text-sm text-white"
                    />
                  </label>
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Education</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateConfig((d) => {
                        d.education.push({
                          school: "New University",
                          degree: "New Degree",
                          period: "YYYY - YYYY",
                        });
                      })
                    }
                    className="btn-secondary !px-3 !py-1 !text-xs"
                  >
                    Add Education
                  </button>
                </div>
                <div className="space-y-3">
                  {siteConfigObj.education.map((item: EducationItem, index: number) => (
                    <div key={`${item.school}-${index}`} className="rounded-lg border border-white/10 bg-black/20 p-3">
                      <div className="mb-3 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            updateConfig((d) => {
                              d.education.splice(index, 1);
                            })
                          }
                          className="btn-secondary !px-3 !py-1 !text-xs"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid gap-3 md:grid-cols-3">
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>School</span>
                          <input
                            value={item.school}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.education[index].school = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>Degree</span>
                          <input
                            value={item.degree}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.education[index].degree = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>Period</span>
                          <input
                            value={item.period}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.education[index].period = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Languages</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateConfig((d) => {
                        d.languages.push({
                          name: "New Language",
                          level: "Level",
                        });
                      })
                    }
                    className="btn-secondary !px-3 !py-1 !text-xs"
                  >
                    Add Language
                  </button>
                </div>
                <div className="space-y-3">
                  {siteConfigObj.languages.map((item: LanguageItem, index: number) => (
                    <div key={`${item.name}-${index}`} className="rounded-lg border border-white/10 bg-black/20 p-3">
                      <div className="mb-3 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            updateConfig((d) => {
                              d.languages.splice(index, 1);
                            })
                          }
                          className="btn-secondary !px-3 !py-1 !text-xs"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid gap-3 md:grid-cols-2">
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>Language</span>
                          <input
                            value={item.name}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.languages[index].name = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="space-y-1 text-xs text-zinc-300">
                          <span>Level</span>
                          <input
                            value={item.level}
                            onChange={(event) =>
                              updateConfig((d) => {
                                d.languages[index].level = event.target.value;
                              })
                            }
                            className="w-full rounded-md border border-white/15 bg-black/30 px-2.5 py-2 text-sm text-white"
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">SEO Metadata</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>Site URL</span>
                    <input
                      value={siteConfigObj.seo.siteUrl}
                      onChange={(event) => updateConfig((d) => (d.seo.siteUrl = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>Meta Title</span>
                    <input
                      value={siteConfigObj.seo.title}
                      onChange={(event) => updateConfig((d) => (d.seo.title = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>Meta Description</span>
                    <textarea
                      rows={2}
                      value={siteConfigObj.seo.description}
                      onChange={(event) => updateConfig((d) => (d.seo.description = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>Keywords (comma-separated)</span>
                    <input
                      value={siteConfigObj.seo.keywords.join(", ")}
                      onChange={(event) =>
                        updateConfig((d) => {
                          d.seo.keywords = event.target.value
                            .split(",")
                            .map((x: string) => x.trim())
                            .filter(Boolean);
                        })
                      }
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>OpenGraph Title</span>
                    <input
                      value={siteConfigObj.seo.ogTitle}
                      onChange={(event) => updateConfig((d) => (d.seo.ogTitle = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>Twitter Title</span>
                    <input
                      value={siteConfigObj.seo.twitterTitle}
                      onChange={(event) => updateConfig((d) => (d.seo.twitterTitle = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>OpenGraph Description</span>
                    <textarea
                      rows={2}
                      value={siteConfigObj.seo.ogDescription}
                      onChange={(event) => updateConfig((d) => (d.seo.ogDescription = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>Twitter Description</span>
                    <textarea
                      rows={2}
                      value={siteConfigObj.seo.twitterDescription}
                      onChange={(event) => updateConfig((d) => (d.seo.twitterDescription = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">Contact Copy (EN/TR)</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>EN Contact Title</span>
                    <input
                      value={siteConfigObj.t.en.contact.title}
                      onChange={(event) => updateConfig((d) => (d.t.en.contact.title = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300">
                    <span>TR Contact Title</span>
                    <input
                      value={siteConfigObj.t.tr.contact.title}
                      onChange={(event) => updateConfig((d) => (d.t.tr.contact.title = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>EN Closing Text</span>
                    <textarea
                      rows={2}
                      value={siteConfigObj.t.en.contact.endText}
                      onChange={(event) => updateConfig((d) => (d.t.en.contact.endText = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
                    <span>TR Closing Text</span>
                    <textarea
                      rows={2}
                      value={siteConfigObj.t.tr.contact.endText}
                      onChange={(event) => updateConfig((d) => (d.t.tr.contact.endText = event.target.value))}
                      className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white"
                    />
                  </label>
                </div>
              </article>
            </div>
          ) : (
            <textarea
              value={siteConfigText}
              onChange={(event) => setSiteConfigText(event.target.value)}
              className="min-h-[70vh] w-full rounded-lg border border-white/15 bg-black/30 px-3 py-3 font-mono text-xs leading-6 text-white outline-none transition focus:border-cyan-300/70"
            />
          )}
        </section>
      )}
    </main>
  );
}
