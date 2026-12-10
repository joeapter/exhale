-- Seed the EXHALE Morocco 2027 trip as an interest-only retreat.
-- Kept in its own migration: Postgres can't use the new 'INTEREST' enum value
-- in the same transaction that adds it.
--
-- startDate/endDate are placeholders inside May 2027 (used only for ordering);
-- the site shows dateLabel ("May 2027") instead. Edit everything in
-- /admin/retreats. Does nothing if a retreat with this slug already exists.

INSERT INTO "retreats" (
  "id", "slug", "status", "title", "tagline", "overview", "location",
  "inclusions", "exclusions",
  "startDate", "endDate", "dateLabel", "capacity", "spotsRemaining",
  "heroImage", "priceFrom", "currency", "pageDesign",
  "seoTitle", "seoDescription", "createdAt", "updatedAt"
) VALUES (
  'morocco2027trip0000000001',
  'morocco-2027',
  'INTEREST',
  'Morocco',
  'From the golden dunes of the Sahara to the magnificent shores of the Atlantic.',
  'Step into a world of timeless beauty, vibrant culture and extraordinary contrasts. From the bustling souks and magnificent palaces of Marrakech to the ancient winding alleyways of Fez, Morocco is a destination that awakens the senses and captures the imagination.',
  'Morocco',
  ARRAY[
    'Round-trip flights from Tel Aviv',
    '10 nights in thoughtfully selected luxury accommodations, including a luxury Sahara desert camp',
    'Exceptional gourmet kosher cuisine, including Shabbat meals',
    'Private transportation and airport transfers',
    'Professional local guides',
    'Meaningful Jewish experiences, including visits to kivrei tzadikim',
    'The personalized hospitality of Exhale throughout'
  ]::TEXT[],
  ARRAY[
    'Travel and medical insurance (required)',
    'Single room supplement',
    'Gratuities for guides and drivers',
    'Optional desert experiences',
    'Personal expenses and shopping'
  ]::TEXT[],
  '2027-05-01 00:00:00',
  '2027-05-11 00:00:00',
  'May 2027',
  30,
  30,
  '/assets/morocco/hero.jpg',
  360000,
  'USD',
  'morocco',
  'Morocco 2027',
  'An EXHALE journey through Morocco in May 2027: Marrakech, the Atlas Mountains, the Sahara, Fez, Meknes and Essaouira, with gourmet kosher cuisine and a beautiful Shabbat. Register priority interest.',
  NOW(),
  NOW()
)
ON CONFLICT ("slug") DO NOTHING;
