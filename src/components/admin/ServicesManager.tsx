"use client";

import { Edit3, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { slugify } from "@/lib/utils";
import type { ServiceItem } from "@/types";

export function ServicesManager({
  services,
  onRefresh,
  onNotify,
}: {
  services: ServiceItem[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [fullDesc, setFullDesc] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [benefitsText, setBenefitsText] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setCategory("Digital Solutions");
    setShortDesc("");
    setFullDesc("");
    setFeaturesText("");
    setBenefitsText("");
    setIsPublished(true);
    setFormOpen(true);
  };

  const openEdit = (s: ServiceItem) => {
    setEditingId(s.id);
    setTitle(s.title);
    setSlug(s.slug);
    setCategory(s.category);
    setShortDesc(s.short_description);
    setFullDesc(s.full_description || "");
    setFeaturesText((s.features || []).join(", "));
    setBenefitsText((s.benefits || []).join("\n"));
    setIsPublished(s.is_published);
    setFormOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        slug: slug.trim() || slugify(title),
        category: category.trim(),
        short_description: shortDesc.trim(),
        full_description: fullDesc.trim() || null,
        features: featuresText
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
        benefits: benefitsText
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean),
        is_published: isPublished,
      };

      const url = editingId
        ? `/api/admin/services/${editingId}`
        : "/api/admin/services";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        onNotify(data.error || "Failed to save service.", true);
        return;
      }

      onNotify(editingId ? "Service updated." : "Service created.");
      setFormOpen(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const toggleVisibility = async (s: ServiceItem) => {
    const res = await fetch(`/api/admin/services/${s.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_published: !s.is_published }),
    });
    if (res.ok) {
      onNotify(
        s.is_published ? "Service hidden from public site." : "Service published."
      );
      await onRefresh();
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this service?")) return;
    const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    if (res.ok) {
      onNotify("Service deleted.");
      await onRefresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">
          Add, edit, categorize, or control visibility of services on the public
          website.
        </p>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSave}
          className="glass-panel rounded-2xl p-6 space-y-4 border border-violet-500/35"
        >
          <h3 className="font-display text-lg font-semibold text-white">
            {editingId ? "Edit Service" : "New Service"}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs text-zinc-400">Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!editingId) setSlug(slugify(e.target.value));
                }}
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400">Slug *</label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400">Category *</label>
              <input
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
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
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400">
              Full Description
            </label>
            <textarea
              rows={3}
              value={fullDesc}
              onChange={(e) => setFullDesc(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs text-zinc-400">
                Features (comma-separated)
              </label>
              <textarea
                rows={2}
                value={featuresText}
                onChange={(e) => setFeaturesText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400">
                Benefits (one per line)
              </label>
              <textarea
                rows={2}
                value={benefitsText}
                onChange={(e) => setBenefitsText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-zinc-200">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            Visible on public website
          </label>

          <div className="flex justify-end gap-3">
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
              className="rounded-full bg-violet-600 px-6 py-2 text-xs font-semibold text-white"
            >
              {saving ? "Saving..." : "Save Service"}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {services.map((s) => (
          <div
            key={s.id}
            className="glass-panel rounded-2xl p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="font-display text-base font-semibold text-white">
                  {s.title}
                </h4>
                <span className="rounded-md border border-white/10 bg-[#08090D] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                  {s.category}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                    s.is_published
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-zinc-700/40 text-zinc-400"
                  }`}
                >
                  {s.is_published ? "ACTIVE" : "HIDDEN"}
                </span>
              </div>
              <p className="text-xs text-zinc-400 max-w-2xl">
                {s.short_description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleVisibility(s)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300 hover:text-white"
              >
                {s.is_published ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" /> Hide
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" /> Show
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => openEdit(s)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300 hover:text-white"
              >
                <Edit3 className="h-3.5 w-3.5" /> Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(s.id)}
                className="rounded-lg border border-white/10 p-1.5 text-red-400 hover:border-red-500/40"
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
