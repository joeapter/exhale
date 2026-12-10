-- Store a self-contained visual and editorial snapshot for each past retreat.
ALTER TABLE "retreats"
ADD COLUMN "archivePublished" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "archiveTheme" TEXT NOT NULL DEFAULT 'desert',
ADD COLUMN "archiveHeroImage" TEXT,
ADD COLUMN "archiveSummary" TEXT,
ADD COLUMN "archiveQuote" TEXT,
ADD COLUMN "archiveQuoteName" TEXT,
ADD COLUMN "archiveMedia" JSONB;

-- Initialize the Noor Glamping retreat with the desert imagery and testimonial
-- that were active while it was being featured.
UPDATE "retreats"
SET
  "archivePublished" = true,
  "archiveTheme" = 'desert',
  "archiveHeroImage" = '/assets/desert-glamping-at-sunset.png',
  "archiveSummary" = 'Two nights at Noor Glamping in the desert of southern Israel. A beautiful pause filled with rest, thoughtful experiences, nourishing food, and open sky.',
  "archiveQuote" = 'Maya, thank you so much for a truly unforgettable experience. You pulled it off with class and finesse. A wonderful five-star retreat: relaxing and rejuvenating, with the perfect blend of activities and restfulness in a gorgeous, serene environment.',
  "archiveQuoteName" = 'Jane S.',
  "archiveMedia" = '[
    {"type":"image","url":"/assets/noor/sunset.png","caption":"Desert sunset"},
    {"type":"image","url":"/assets/noor/grounds.webp","caption":"Noor Glamping"},
    {"type":"image","url":"/assets/noor/fire.webp","caption":"Evening by the fire"},
    {"type":"image","url":"/assets/noor/lounge.webp","caption":"Space to rest"},
    {"type":"image","url":"/assets/noor/bed.webp","caption":"Glamping accommodation"},
    {"type":"image","url":"/assets/noor/pool.webp","caption":"A quiet desert afternoon"}
  ]'::jsonb
WHERE "slug" = 'exhale-desert-escape';

INSERT INTO "site_settings" ("key", "value", "updatedAt")
VALUES ('whisper_mode', 'false', NOW())
ON CONFLICT ("key") DO NOTHING;
