"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { upload } from "@vercel/blob/client";
import type { ArchiveMediaItem } from "@/lib/past-retreats";

type Retreat = {
  id: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  archivePublished: boolean;
  archiveTheme: string;
  archiveHeroImage: string | null;
  archiveSummary: string | null;
  archiveQuote: string | null;
  archiveQuoteName: string | null;
  archiveMedia: unknown;
};

type Draft = {
  archivePublished: boolean;
  archiveTheme: "desert" | "forest";
  archiveHeroImage: string;
  archiveSummary: string;
  archiveQuote: string;
  archiveQuoteName: string;
  archiveMedia: ArchiveMediaItem[];
};

export default function PastRetreatsEditor({ retreats }: { retreats: Retreat[] }) {
  const [drafts, setDrafts] = useState<Record<string, Draft>>(
    Object.fromEntries(
      retreats.map((retreat) => [
        retreat.id,
        {
          archivePublished: retreat.archivePublished,
          archiveTheme: retreat.archiveTheme === "forest" ? "forest" : "desert",
          archiveHeroImage: retreat.archiveHeroImage ?? "",
          archiveSummary: retreat.archiveSummary ?? "",
          archiveQuote: retreat.archiveQuote ?? "",
          archiveQuoteName: retreat.archiveQuoteName ?? "",
          archiveMedia: Array.isArray(retreat.archiveMedia)
            ? (retreat.archiveMedia as ArchiveMediaItem[])
            : [],
        },
      ])
    )
  );
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const [error, setError] = useState<Record<string, string>>({});
  const heroInputs = useRef<Record<string, HTMLInputElement | null>>({});
  const mediaInputs = useRef<Record<string, HTMLInputElement | null>>({});

  function update<K extends keyof Draft>(id: string, key: K, value: Draft[K]) {
    setDrafts((current) => ({
      ...current,
      [id]: { ...current[id], [key]: value },
    }));
    setSaved(null);
  }

  async function uploadFile(file: File, archiveMedia = false) {
    if (archiveMedia) {
      const blob = await upload(
        `past-retreats/${Date.now()}-${safeFilename(file.name)}`,
        file,
        {
          access: "public",
          handleUploadUrl: "/api/admin/archive-upload",
          contentType: file.type,
          multipart: file.type.startsWith("video/"),
        }
      );
      return {
        url: blob.url,
        type: file.type.startsWith("video/") ? ("video" as const) : ("image" as const),
      };
    }

    const form = new FormData();
    form.append("file", file);
    const response = await fetch("/api/admin/upload", { method: "POST", body: form });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error ?? "Upload failed.");
    return data as { url: string; type?: "image" | "video" };
  }

  async function uploadHero(id: string, file: File) {
    setUploading(`${id}:hero`);
    setError((current) => ({ ...current, [id]: "" }));
    try {
      const { url } = await uploadFile(file);
      update(id, "archiveHeroImage", url);
    } catch (err) {
      setError((current) => ({
        ...current,
        [id]: err instanceof Error ? err.message : "Hero upload failed.",
      }));
    } finally {
      setUploading(null);
    }
  }

  async function uploadMedia(id: string, files: FileList) {
    setUploading(`${id}:media`);
    setError((current) => ({ ...current, [id]: "" }));
    try {
      const additions: ArchiveMediaItem[] = [];
      for (const file of Array.from(files)) {
        const result = await uploadFile(file, true);
        additions.push({
          type: result.type ?? (file.type.startsWith("video/") ? "video" : "image"),
          url: result.url,
          caption: "",
        });
      }
      update(id, "archiveMedia", [...drafts[id].archiveMedia, ...additions]);
    } catch (err) {
      setError((current) => ({
        ...current,
        [id]: err instanceof Error ? err.message : "Media upload failed.",
      }));
    } finally {
      setUploading(null);
    }
  }

  async function save(id: string) {
    setSaving(id);
    setSaved(null);
    setError((current) => ({ ...current, [id]: "" }));
    try {
      const response = await fetch(`/api/admin/past-retreats/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(drafts[id]),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Save failed.");
      setSaved(id);
    } catch (err) {
      setError((current) => ({
        ...current,
        [id]: err instanceof Error ? err.message : "Save failed.",
      }));
    } finally {
      setSaving(null);
    }
  }

  if (retreats.length === 0) {
    return <p className="prose-exhale">Create a retreat first, then archive it here.</p>;
  }

  return (
    <div className="space-y-8">
      {retreats.map((retreat) => {
        const draft = drafts[retreat.id];
        return (
          <section
            key={retreat.id}
            className="p-6 md:p-8"
            style={{
              background: "#FAF7F2",
              border: "1px solid rgba(228,216,201,0.8)",
            }}
          >
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between mb-8">
              <div>
                <p className="label-sm text-[#B89080] mb-2">
                  {new Date(retreat.startDate).toLocaleDateString("en-IL", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <h2
                  style={{
                    fontFamily: "Cormorant Garamond, Georgia, serif",
                    fontWeight: 300,
                    fontSize: "1.75rem",
                    color: "var(--color-espresso)",
                  }}
                >
                  {retreat.title}
                </h2>
                <p style={{ fontFamily: "Jost", fontSize: "0.8125rem", color: "var(--color-taupe)" }}>
                  {retreat.location}
                </p>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.archivePublished}
                  onChange={(event) =>
                    update(retreat.id, "archivePublished", event.target.checked)
                  }
                />
                <span className="label-sm text-[#7A6A5A]">Show in archive</span>
              </label>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Theme snapshot">
                <select
                  value={draft.archiveTheme}
                  onChange={(event) =>
                    update(
                      retreat.id,
                      "archiveTheme",
                      event.target.value as "desert" | "forest"
                    )
                  }
                  className="field-base"
                >
                  <option value="desert">Desert</option>
                  <option value="forest">Forest</option>
                </select>
              </Field>

              <Field label="Hero image">
                <input
                  value={draft.archiveHeroImage}
                  onChange={(event) =>
                    update(retreat.id, "archiveHeroImage", event.target.value)
                  }
                  className="field-base"
                  placeholder="/assets/..."
                />
                <input
                  ref={(element) => {
                    heroInputs.current[retreat.id] = element;
                  }}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) uploadHero(retreat.id, file);
                    event.target.value = "";
                  }}
                />
                <SmallButton
                  onClick={() => heroInputs.current[retreat.id]?.click()}
                  disabled={uploading === `${retreat.id}:hero`}
                  label={uploading === `${retreat.id}:hero` ? "Uploading..." : "Upload hero"}
                />
              </Field>

              <Field label="Archive introduction" wide>
                <textarea
                  value={draft.archiveSummary}
                  onChange={(event) =>
                    update(retreat.id, "archiveSummary", event.target.value)
                  }
                  className="field-base"
                  rows={4}
                />
              </Field>

              <Field label="Featured testimonial" wide>
                <textarea
                  value={draft.archiveQuote}
                  onChange={(event) =>
                    update(retreat.id, "archiveQuote", event.target.value)
                  }
                  className="field-base"
                  rows={4}
                />
              </Field>

              <Field label="Testimonial attribution">
                <input
                  value={draft.archiveQuoteName}
                  onChange={(event) =>
                    update(retreat.id, "archiveQuoteName", event.target.value)
                  }
                  className="field-base"
                />
              </Field>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between gap-4 mb-4">
                <p className="label-sm text-[#9B8F84]">Gallery photos and videos</p>
                <div>
                  <input
                    ref={(element) => {
                      mediaInputs.current[retreat.id] = element;
                    }}
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    className="hidden"
                    onChange={(event) => {
                      if (event.target.files?.length) {
                        uploadMedia(retreat.id, event.target.files);
                      }
                      event.target.value = "";
                    }}
                  />
                  <SmallButton
                    onClick={() => mediaInputs.current[retreat.id]?.click()}
                    disabled={uploading === `${retreat.id}:media`}
                    label={
                      uploading === `${retreat.id}:media`
                        ? "Uploading..."
                        : "Upload media"
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {draft.archiveMedia.map((item, index) => (
                  <div
                    key={`${item.url}-${index}`}
                    className="p-3"
                    style={{ border: "1px solid rgba(228,216,201,0.8)" }}
                  >
                    <div className="aspect-video bg-[#F5EFE7] overflow-hidden mb-3">
                      {item.type === "video" ? (
                        <video src={item.url} controls className="h-full w-full object-cover" />
                      ) : (
                        <div className="relative h-full w-full">
                          <Image
                            src={item.url}
                            alt={item.caption || "Archive preview"}
                            fill
                            sizes="300px"
                            className="object-cover"
                          />
                        </div>
                      )}
                    </div>
                    <input
                      value={item.caption ?? ""}
                      onChange={(event) => {
                        const next = [...draft.archiveMedia];
                        next[index] = { ...item, caption: event.target.value };
                        update(retreat.id, "archiveMedia", next);
                      }}
                      className="field-base"
                      placeholder="Caption"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        update(
                          retreat.id,
                          "archiveMedia",
                          draft.archiveMedia.filter((_, mediaIndex) => mediaIndex !== index)
                        )
                      }
                      className="label-sm mt-3 text-[#9B8F84]"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {error[retreat.id] && (
              <p className="mt-5" style={{ color: "var(--color-candle)" }}>
                {error[retreat.id]}
              </p>
            )}

            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => save(retreat.id)}
                disabled={saving === retreat.id}
                className="px-7 py-3 uppercase disabled:opacity-60"
                style={{
                  fontFamily: "Jost",
                  fontWeight: 400,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.16em",
                  background: "var(--color-espresso)",
                  color: "#FAF7F2",
                }}
              >
                {saving === retreat.id ? "Saving..." : "Save archive"}
              </button>
              {saved === retreat.id && (
                <span style={{ color: "#5A7A5A", fontFamily: "Jost", fontSize: "0.8125rem" }}>
                  Saved.
                </span>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function safeFilename(name: string) {
  const trimmed = name.trim();
  const ext = trimmed.includes(".") ? trimmed.split(".").pop()?.toLowerCase() : "jpg";
  const base = trimmed.replace(/\.[^/.]+$/, "");
  const slug = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

  return `${slug || "archive-media"}.${ext || "jpg"}`;
}

function Field({
  label,
  wide = false,
  children,
}: {
  label: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={wide ? "md:col-span-2" : ""}>
      <span className="label-sm text-[#9B8F84] block mb-2">{label}</span>
      {children}
    </label>
  );
}

function SmallButton({
  label,
  onClick,
  disabled,
}: {
  label: string;
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="label-sm mt-3 px-3 py-2 disabled:opacity-60"
      style={{
        border: "1px solid rgba(184,144,128,0.45)",
        color: "var(--color-taupe)",
      }}
    >
      {label}
    </button>
  );
}
