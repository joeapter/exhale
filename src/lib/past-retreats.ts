export type ArchiveMediaItem = {
  type: "image" | "video";
  url: string;
  caption?: string;
};

export function parseArchiveMedia(value: unknown): ArchiveMediaItem[] {
  if (!Array.isArray(value)) return [];

  return value.filter((item): item is ArchiveMediaItem => {
    if (!item || typeof item !== "object") return false;
    const media = item as Record<string, unknown>;
    return (
      (media.type === "image" || media.type === "video") &&
      typeof media.url === "string" &&
      (media.caption === undefined || typeof media.caption === "string")
    );
  });
}

