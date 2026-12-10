// ─────────────────────────────────────────────────────────────────────────────
// EXHALE Morocco 2027 — page content
//
// Everything on /morocco reads from this file. Edit copy here; the layout
// lives in src/app/(public)/morocco/page.tsx.
//
// Photos: drop files into public/assets/morocco/ and set `image` to
// "/assets/morocco/<file>". Any slot without an image shows a patterned
// placeholder.
//
// The trip's dates, price, inclusions, exclusions and status are edited in
// /admin/retreats (slug "morocco-2027"); the values here are only fallbacks.
//
// ⚠ DRAFT: the route, inclusions and FAQ answers below are a working draft
// and must be checked against the confirmed supplier contracts before launch.
// ─────────────────────────────────────────────────────────────────────────────

// Facts that come from the retreat record in /admin/retreats (with these
// files' values as the fallback before that record exists).
export type MoroccoTrip = {
  slug: string;
  title: string;
  tagline: string | null;
  when: string;
  price: string | null;
  status: "INTEREST" | "PUBLISHED" | "SOLD_OUT";
  heroImage: string | null;
  inclusions: string[];
  exclusions: string[];
  faqs: { question: string; answer: string }[];
};

export const MOROCCO_SLUG = "morocco-2027";

export const MOROCCO = {
  title: "Morocco",
  season: "May 2027",
  priceUsd: 3600,
  priceNote: "per person · based on double occupancy",
  priceIncludes: "Including round-trip flights from Tel Aviv",
  tagline: "From the golden dunes of the Sahara to the magnificent shores of the Atlantic.",
  duration: "11 days · 10 nights",
  whatsappMessage:
    "Hi! I'm interested in the EXHALE Morocco journey in May 2027 and would love to hear more.",
  heroImage: "/assets/morocco/hero.jpg" as string | undefined,
  introImage: "/assets/morocco/intro.jpg" as string | undefined,
  culinaryImage: "/assets/morocco/culinary.jpg" as string | undefined,
  registerImage: "/assets/morocco/register.jpg" as string | undefined,
};

export const JOURNEY_COPY: string[] = [
  "Step into a world of timeless beauty, vibrant culture and extraordinary contrasts. From the bustling souks and magnificent palaces of Marrakech to the ancient winding alleyways of Fez, Morocco is a destination that awakens the senses and captures the imagination.",
  "Journey through the majestic Atlas Mountains, discover hidden palm-filled oases, explore centuries-old kasbahs and walk through the spectacular landscapes that have inspired some of Hollywood's greatest films. Experience the charm of traditional Berber villages, the beauty of the Valley of Roses and the fascinating history of Morocco's imperial cities.",
  "Discover the remarkable story of Moroccan Jewry as we visit historic synagogues, ancient Jewish quarters and places that preserve centuries of rich Jewish heritage.",
];

export type Destination = {
  name: string;
  tagline: string;
  description: string;
  image?: string;
};

export const DESTINATIONS: Destination[] = [
  {
    name: "Marrakech",
    image: "/assets/morocco/marrakech.jpg",
    tagline: "The Red City",
    description:
      "Rose-coloured walls, hidden riad courtyards and the hum of the souks. We walk the historic Jewish Mellah, visit the Lazama Synagogue and the kivrei tzadikim, and linger in the Bahia Palace and Jardin Majorelle.",
  },
  {
    name: "The High Atlas",
    image: "/assets/morocco/atlas.jpg",
    tagline: "Majestic mountains",
    description:
      "Over the Tizi n'Tichka pass, through dramatic mountain landscapes and traditional Berber villages clinging to red-earth slopes.",
  },
  {
    name: "Aït Ben Haddou",
    image: "/assets/morocco/ait-ben-haddou.jpg",
    tagline: "The Hollywood of Africa",
    description:
      "A UNESCO-listed fortified village of earthen kasbahs and the backdrop to Gladiator and The Mummy, followed by the film studios of nearby Ouarzazate.",
  },
  {
    name: "Skoura",
    image: "/assets/morocco/skoura.jpg",
    tagline: "The palm oasis",
    description:
      "A magnificent palm oasis dotted with centuries-old kasbahs, gateway to the Valley of Roses and the Road of a Thousand Kasbahs that leads toward the Sahara.",
  },
  {
    name: "The Sahara",
    image: "/assets/morocco/sahara.jpg",
    tagline: "Beneath a thousand stars",
    description:
      "The golden dunes of Erg Chebbi at sunset, a gourmet kosher dinner beneath the stars and a night in a beautifully appointed private tent at our luxury desert camp, then a Sahara sunrise.",
  },
  {
    name: "Fez",
    image: "/assets/morocco/fez.jpg",
    tagline: "The soul of Moroccan Jewry",
    description:
      "Home to some of the greatest Torah scholars of Moroccan Jewry. We walk the historic Mellah, visit the Ibn Danan Synagogue and daven at the kevarim of Rabbi Yehuda Ben Attar and Solika HaTzadeket.",
  },
  {
    name: "Meknes",
    image: "/assets/morocco/meknes.jpg",
    tagline: "The imperial city",
    description:
      "One of Morocco's four imperial cities, with the monumental Bab Mansour gateway, royal architecture and the legacy of its historic Jewish quarter.",
  },
  {
    name: "Essaouira",
    image: "/assets/morocco/essaouira.jpg",
    tagline: "Mogador, on the Atlantic",
    description:
      "Whitewashed walls, blue fishing boats and ocean ramparts. We visit the kever, home and synagogue of Rabbi Chaim Pinto and the Bayt Dakira Jewish Heritage Museum, and watch the sun set over the Atlantic.",
  },
];

export const ROUTE = {
  heading: "Where we're going",
  paragraphs: [
    "Eleven extraordinary days of authentic discovery, refined luxury and meaningful Jewish experiences, from the Red City to the Sahara and the Atlantic coast.",
    "We're finalising the exact route with our partners on the ground. Priority registrants will be the first to receive the full day-by-day itinerary.",
  ],
  disclaimer:
    "Itinerary, accommodations, travel dates and experiences are subject to final confirmation.",
  places: [
    { name: "Marrakech", note: "The Red City, its historic Mellah and the Lazama Synagogue" },
    { name: "The High Atlas", note: "Mountain passes and traditional Berber villages" },
    { name: "Aït Ben Haddou & Ouarzazate", note: "Ancient kasbahs and the Hollywood of Africa" },
    { name: "Skoura & the Valley of Roses", note: "Palm oases and the Road of a Thousand Kasbahs" },
    { name: "The Sahara", note: "The golden dunes of Erg Chebbi and a luxury desert camp" },
    { name: "Midelt & Ifrane", note: "The Ziz Valley and the cedar forests of the Middle Atlas" },
    { name: "Fez", note: "The Mellah, historic synagogues and the kivrei tzadikim" },
    { name: "Meknes", note: "One of Morocco's four imperial cities" },
    { name: "Essaouira", note: "Rabbi Chaim Pinto and the shores of the Atlantic" },
  ],
  highlights: [
    "A beautiful Shabbat together",
    "Visits to kivrei tzadikim",
    "A night at a luxury Sahara desert camp",
    "Historic synagogues and Jewish quarters",
  ],
};

export type Hotel = {
  name: string;
  location: string;
  nights: number;
  description: string;
  image?: string;
};

// Leave empty until confirmed: the page then shows a "being finalised" note.
export const HOTELS: Hotel[] = [];

export const HOTELS_PENDING_NOTE =
  "We are finalising a collection of luxury hotels and a luxury Sahara desert camp, chosen for their beauty, comfort and hospitality. Confirmed properties will be announced here first, and priority registrants will hear before anyone else.";

export const CULINARY = {
  heading: "Gourmet kosher, Moroccan soul",
  paragraphs: [
    "Exceptional gourmet kosher cuisine accompanies us throughout the journey, from festive dinners in Morocco's great cities to a dinner beneath the stars in the Sahara.",
    "Expect the flavours of Morocco at their finest: slow-cooked tagines, fragrant couscous, delicate pastillas, fresh salads and mint tea poured from a height, alongside lighter dishes for those who prefer them.",
    "Shabbat together is the heart of the journey: an elegant Friday night dinner, Kiddush and a gourmet Shabbat lunch, Seudah Shlishit, and Havdalah followed by Melave Malka.",
  ],
  highlights: [
    "Gourmet kosher cuisine throughout",
    "Kosher dinner beneath the Sahara stars",
    "Festive Shabbat meals together",
    "Dietary requirements catered for on request",
  ],
};

export const INCLUDED: string[] = [
  "Round-trip flights from Tel Aviv",
  "10 nights in thoughtfully selected luxury accommodations, including a luxury Sahara desert camp",
  "Exceptional gourmet kosher cuisine, including Shabbat meals",
  "Private transportation and airport transfers",
  "Professional local guides",
  "Meaningful Jewish experiences, including visits to kivrei tzadikim",
  "The personalized hospitality of Exhale throughout",
];

export const NOT_INCLUDED: string[] = [
  "Travel and medical insurance (required)",
  "Single room supplement",
  "Gratuities for guides and drivers",
  "Optional desert experiences",
  "Personal expenses and shopping",
];

export type Faq = { question: string; answer: string };

export const FAQS: { category: string; items: Faq[] }[] = [
  {
    category: "Kashrus",
    items: [
      {
        question: "How is kashrus handled throughout the trip?",
        answer:
          "All food is fully kosher and prepared by a dedicated kosher culinary team. Full details of the supervision will be published here once confirmed. If you keep a specific standard, tell us when you register and we'll speak with you directly.",
      },
      {
        question: "Can you accommodate dietary requirements?",
        answer:
          "Yes. Let us know about allergies, gluten-free or other needs in the registration form and we'll plan for them in advance.",
      },
    ],
  },
  {
    category: "Mobility & pace",
    items: [
      {
        question: "How physically demanding is the journey?",
        answer:
          "Moderate. Medina streets are cobbled and uneven, there are some stairs, the desert camp involves walking on sand, and several days include long scenic drives. You should be comfortable walking for 2–3 hours at a gentle pace. If you have mobility concerns, please contact us before registering and we'll talk it through honestly.",
      },
    ],
  },
  {
    category: "Flights",
    items: [
      {
        question: "Are flights included?",
        answer:
          "Yes. Round-trip flights from Tel Aviv to Marrakech are included in the price. Flight details will be shared with priority registrants as soon as they are confirmed. If you would like to join from elsewhere, let us know when you register.",
      },
    ],
  },
  {
    category: "Accommodation",
    items: [
      {
        question: "Where will we stay?",
        answer:
          "In thoughtfully selected luxury hotels, with one unforgettable night at a luxury desert camp in the Sahara. Confirmed properties will be announced on this page.",
      },
      {
        question: "Can I have a room to myself?",
        answer:
          "Yes. Pricing is per person based on double occupancy; single rooms are available for a supplement, subject to availability. Let us know your preference when you register.",
      },
    ],
  },
  {
    category: "Payment",
    items: [
      {
        question: "Do I pay anything to register?",
        answer:
          "No. Priority registration is a free, non-binding expression of interest. We are not taking payments until our hotels, suppliers and flights are confirmed.",
      },
      {
        question: "What happens after I register interest?",
        answer:
          "Priority registrants are the first to receive the confirmed itinerary, hotels and payment terms, and the first invited to secure a place with a deposit. Places are limited.",
      },
    ],
  },
];

/** Used before the morocco-2027 retreat record exists (e.g. local dev without a DB). */
export const MOROCCO_FALLBACK_TRIP: MoroccoTrip = {
  slug: MOROCCO_SLUG,
  title: MOROCCO.title,
  tagline: MOROCCO.tagline,
  when: MOROCCO.season,
  price: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(MOROCCO.priceUsd),
  status: "INTEREST",
  heroImage: null,
  inclusions: INCLUDED,
  exclusions: NOT_INCLUDED,
  faqs: [],
};
