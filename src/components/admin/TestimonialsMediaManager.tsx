"use client";

import { Copy, Eye, EyeOff, Plus, Star, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import type { Testimonial } from "@/types";

export interface MediaFileItem {
  name: string;
  path: string;
  publicUrl: string;
  size: number;
  createdAt?: string;
}

export function TestimonialsManager({
  testimonials,
  onRefresh,
  onNotify,
}: {
  testimonials: Testimonial[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [authorRole, setAuthorRole] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [quote, setQuote] = useState("");
  const [rating, setRating] = useState(5);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author_name: authorName.trim(),
          author_role: authorRole.trim() || null,
          company_name: companyName.trim() || null,
          quote: quote.trim(),
          rating,
          is_published: isPublished,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        onNotify(data.error || "Failed to add testimonial.", true);
        return;
      }
      onNotify("Testimonial saved.");
      setAuthorName("");
      setAuthorRole("");
      setCompanyName("");
      setQuote("");
      setFormOpen(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (t: Testimonial) => {
    const res = await fetch(`/api/admin/testimonials/${t.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_published: !t.is_published }),
    });
    if (res.ok) {
      onNotify(t.is_published ? "Testimonial unpublished." : "Testimonial published.");
      await onRefresh();
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this testimonial?")) return;
    const res = await fetch(`/api/admin/testimonials/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      onNotify("Testimonial deleted.");
      await onRefresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">
          Add and publish verified client testimonials. Only published entries
          appear on the homepage.
        </p>
        <button
          type="button"
          onClick={() => setFormOpen((p) => !p)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleCreate}
          className="glass-panel rounded-2xl p-6 space-y-4 border border-violet-500/35"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <input
              type="text"
              required
              placeholder="Client Name *"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              type="text"
              placeholder="Role (e.g. Founder)"
              value={authorRole}
              onChange={(e) => setAuthorRole(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              type="text"
              placeholder="Company"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <textarea
            rows={3}
            required
            placeholder="Verified client quote *"
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs text-zinc-300">
              <label className="flex items-center gap-2">
                Rating:
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="rounded-lg border border-white/10 bg-[#08090D] px-2.5 py-1 text-white"
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} Stars
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                />
                Publish immediately
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-violet-600 px-6 py-2 text-xs font-semibold text-white"
            >
              {saving ? "Saving..." : "Save Testimonial"}
            </button>
          </div>
        </form>
      )}

      {testimonials.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-sm text-zinc-400">
          No client testimonials added yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="glass-panel rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      t.is_published
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-zinc-700/40 text-zinc-400"
                    }`}
                  >
                    {t.is_published ? "PUBLISHED" : "DRAFT"}
                  </span>
                </div>
                <p className="mt-3 text-sm text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-3 text-xs font-semibold text-white">
                  {t.author_name}
                  {(t.author_role || t.company_name) && (
                    <span className="font-normal text-zinc-400">
                      {" "}
                      — {[t.author_role, t.company_name].filter(Boolean).join(", ")}
                    </span>
                  )}
                </p>
              </div>
              <div className="flex justify-end gap-2 border-t border-white/[0.06] pt-3">
                <button
                  type="button"
                  onClick={() => togglePublish(t)}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300"
                >
                  {t.is_published ? (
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
                  onClick={() => handleDelete(t.id)}
                  className="rounded-lg border border-white/10 p-1.5 text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function MediaManager({
  files,
  onRefresh,
  onNotify,
}: {
  files: MediaFileItem[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        onNotify(data.error || "Upload failed.", true);
        return;
      }
      onNotify("Media asset uploaded.");
      await onRefresh();
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (path: string) => {
    if (!window.confirm("Remove this media asset?")) return;
    const res = await fetch(
      `/api/admin/media?path=${encodeURIComponent(path)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      onNotify("Media asset deleted.");
      await onRefresh();
    }
  };

  const copyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url);
    onNotify("Public URL copied to clipboard.");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">
          Upload and manage images stored in your Supabase Storage{" "}
          <code>media</code> bucket (max 5 MB).
        </p>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-xs font-semibold text-white">
          <Upload className="h-4 w-4" />
          <span>{uploading ? "Uploading..." : "Upload Asset"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            className="hidden"
            onChange={handleUpload}
          />
        </label>
      </div>

      {files.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-sm text-zinc-400">
          No uploaded files in the media bucket yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {files.map((file) => (
            <div
              key={file.path}
              className="glass-panel overflow-hidden rounded-2xl flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#08090D] flex items-center justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={file.publicUrl}
                  alt={file.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <span className="truncate text-xs text-zinc-300">
                  {file.name}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyUrl(file.publicUrl)}
                    title="Copy Public URL"
                    className="rounded-lg border border-white/10 p-1.5 text-zinc-300 hover:text-white"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(file.path)}
                    title="Delete file"
                    className="rounded-lg border border-white/10 p-1.5 text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
