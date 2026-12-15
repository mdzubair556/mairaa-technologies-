"use client";

import { Edit3, Eye, EyeOff, Plus, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { slugify } from "@/lib/utils";
import type { Project } from "@/types";

const PROJECT_CATEGORIES = [
  "AI & Business Automation",
  "Digital Marketing",
  "Branding & Creative Design",
  "E-Commerce Solutions",
  "Web & Mobile App Development",
  "Billing & Business Software",
];

interface ProjectFormState {
  title: string;
  slug: string;
  category: string;
  short_description: string;
  full_description: string;
  image_url: string;
  technologies: string;
  live_url: string;
  is_demo: boolean;
  is_featured: boolean;
  is_published: boolean;
  display_order: number;
}

const EMPTY_FORM: ProjectFormState = {
  title: "",
  slug: "",
  category: PROJECT_CATEGORIES[0],
  short_description: "",
  full_description: "",
  image_url: "/images/projects/project-ai-suite.svg",
  technologies: "Next.js, TypeScript, Supabase",
  live_url: "",
  is_demo: true,
  is_featured: false,
  is_published: true,
  display_order: 0,
};

export function ProjectsManager({
  projects,
  onRefresh,
  onNotify,
}: {
  projects: Project[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      category: p.category,
      short_description: p.short_description,
      full_description: p.full_description || "",
      image_url: p.image_url || "",
      technologies: (p.technologies || []).join(", "),
      live_url: p.live_url || "",
      is_demo: p.is_demo,
      is_featured: p.is_featured,
      is_published: p.is_published,
      display_order: p.display_order || 0,
    });
    setFormOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        onNotify(data.error || "Image upload failed.", true);
        return;
      }
      setForm((prev) => ({ ...prev, image_url: data.file.publicUrl }));
      onNotify("Project image uploaded to Supabase Storage.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim() || slugify(form.title),
        category: form.category,
        short_description: form.short_description.trim(),
        full_description: form.full_description.trim() || null,
        image_url: form.image_url.trim() || null,
        technologies: form.technologies
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        live_url: form.live_url.trim() || null,
        is_demo: form.is_demo,
        is_featured: form.is_featured,
        is_published: form.is_published,
        display_order: Number(form.display_order) || 0,
      };

      const url = editingId
        ? `/api/admin/projects/${editingId}`
        : "/api/admin/projects";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        onNotify(data.error || "Failed to save project.", true);
        return;
      }

      onNotify(editingId ? "Project updated." : "Project created.");
      setFormOpen(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (p: Project) => {
    const res = await fetch(`/api/admin/projects/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_published: !p.is_published }),
    });
    if (res.ok) {
      onNotify(
        p.is_published ? "Project unpublished." : "Project published live."
      );
      await onRefresh();
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this project permanently?")) return;
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      onNotify("Project deleted.");
      await onRefresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">
          Manage portfolio builds, demonstration showcases, and featured cards.
        </p>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSave}
          className="glass-panel rounded-2xl p-6 space-y-4 border border-violet-500/35"
        >
          <h3 className="font-display text-lg font-semibold text-white">
            {editingId ? "Edit Project" : "New Project"}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs text-zinc-400">Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    title: e.target.value,
                    slug: editingId ? prev.slug : slugify(e.target.value),
                  }))
                }
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400">Slug *</label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                }
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-zinc-400">Category *</label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, category: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
              >
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-zinc-400">
                Technologies (comma-separated)
              </label>
              <input
                type="text"
                value={form.technologies}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, technologies: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-zinc-400">
              Short Description *
            </label>
            <textarea
              rows={2}
              required
              value={form.short_description}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  short_description: e.target.value,
                }))
              }
              className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400">
              Full Description
            </label>
            <textarea
              rows={3}
              value={form.full_description}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  full_description: e.target.value,
                }))
              }
              className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs text-zinc-400">
                Image URL (or upload below)
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  type="text"
                  value={form.image_url}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, image_url: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                />
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-[#11131A] px-3 py-2 text-xs text-white hover:border-violet-400">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploading ? "..." : "Upload"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs text-zinc-400">
                Live URL (optional)
              </label>
              <input
                type="url"
                value={form.live_url}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, live_url: e.target.value }))
                }
                placeholder="https://..."
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2 text-xs text-zinc-200">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_demo}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, is_demo: e.target.checked }))
                }
              />
              Mark as Demonstration Build
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    is_featured: e.target.checked,
                  }))
                }
              />
              Featured on Homepage
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    is_published: e.target.checked,
                  }))
                }
              />
              Published
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-full border border-white/15 px-5 py-2 text-xs text-zinc-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-violet-600 px-6 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Project"}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <div
            key={p.id}
            className="glass-panel rounded-2xl p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] text-violet-400">
                    {p.category}
                  </span>
                  <h4 className="font-display text-lg font-semibold text-white">
                    {p.title}
                  </h4>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono ${
                    p.is_published
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                      : "bg-zinc-700/30 text-zinc-400 border border-zinc-600/40"
                  }`}
                >
                  {p.is_published ? "PUBLISHED" : "DRAFT"}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                {p.short_description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-white/10 bg-[#08090D] px-2 py-0.5 text-[10px] text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-white/[0.06] pt-3">
              <button
                type="button"
                onClick={() => togglePublish(p)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300 hover:text-white"
              >
                {p.is_published ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" /> Unpublish
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" /> Publish
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => openEdit(p)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300 hover:text-white"
              >
                <Edit3 className="h-3.5 w-3.5" /> Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-red-400 hover:border-red-500/40"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
