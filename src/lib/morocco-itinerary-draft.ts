// ─────────────────────────────────────────────────────────────────────────────
// DRAFT day-by-day itinerary for Morocco 2027. NOT shown on the site.
//
// The public page only lists the places (ROUTE in ./morocco.ts) while the exact
// route is being worked out. To bring the day-by-day accordion back, import
// ITINERARY here into src/app/(public)/morocco/page.tsx and render
// <MoroccoItinerary days={ITINERARY} /> from src/components/morocco/.
// ─────────────────────────────────────────────────────────────────────────────
export type ItineraryDay = {
  day: number;
  title: string;
  location: string;
  paragraphs: string[];
  highlightsLabel?: string;
  highlights?: string[];
  after?: string[];
  signoff?: string;
  overnight?: string;
};

export const ITINERARY: ItineraryDay[] = [
  {
    day: 1,
    title: "Welcome to the Kingdom of Morocco",
    location: "Marrakech",
    paragraphs: [
      "Our extraordinary journey begins in Marrakech, Morocco's enchanting Red City.",
      "Enjoy a private airport transfer, settle into your luxury accommodations and take time to unwind.",
      "As evening approaches, meet your fellow travelers over an elegant gourmet kosher welcome dinner and discover the warmth of Moroccan hospitality.",
    ],
    overnight: "Marrakech",
  },
  {
    day: 2,
    title: "The Enchantment of the Red City",
    location: "Marrakech",
    paragraphs: [
      "Immerse yourself in the extraordinary sights, colors and atmosphere of Marrakech. Discover magnificent palaces, exquisite gardens, vibrant souks and centuries of Jewish heritage.",
    ],
    highlights: [
      "Jardin Majorelle",
      "Bahia Palace",
      "Historic Jewish Mellah",
      "Lazama Synagogue",
      "Kivrei Tzadikim",
      "Traditional Moroccan souks",
      "Artisan workshops and shopping",
    ],
    overnight: "Marrakech",
  },
  {
    day: 3,
    title: "Majestic Mountains & the Hollywood of Africa",
    location: "High Atlas Mountains · Aït Ben Haddou · Ouarzazate",
    paragraphs: [
      "Ascend into the spectacular High Atlas Mountains, traveling through dramatic mountain passes, traditional Berber villages and breathtaking landscapes.",
      "Explore the legendary Aït Ben Haddou, a UNESCO World Heritage Site and filming location for Gladiator, The Mummy and numerous Hollywood productions.",
      "Continue to Ouarzazate, famously known as the Hollywood of Africa, before arriving in the enchanting palm oasis of Skoura.",
    ],
    highlights: [
      "High Atlas Mountains",
      "Tizi n'Tichka mountain pass",
      "Traditional Berber villages",
      "Aït Ben Haddou",
      "Atlas Film Studios",
      "Ouarzazate",
    ],
    overnight: "Skoura",
  },
  {
    day: 4,
    title: "Hidden Oases & Beneath a Thousand Stars",
    location: "Skoura · Valley of Roses · Sahara Desert",
    paragraphs: [
      "Awaken in the tranquil surroundings of Skoura, a magnificent palm oasis dotted with centuries-old kasbahs.",
      "Journey through the picturesque Valley of Roses and along the legendary Road of a Thousand Kasbahs.",
      "As the landscape transforms, the magnificent golden dunes of the Sahara emerge before us. Arrive at our luxury desert camp for one of the most unforgettable experiences of our journey.",
    ],
    highlights: [
      "Skoura palm oasis",
      "Ancient Moroccan kasbahs",
      "Valley of Roses",
      "Erg Chebbi sand dunes",
      "Spectacular Sahara sunset",
      "Luxury desert glamping",
      "Gourmet kosher dinner beneath the stars",
      "Traditional Moroccan entertainment",
    ],
    after: [
      "Retreat to the comfort of your beautifully appointed private tent, surrounded by the extraordinary tranquility of the Sahara.",
    ],
    overnight: "Luxury Sahara Desert Camp",
  },
  {
    day: 5,
    title: "Golden Dunes & Endless Palm Groves",
    location: "Merzouga · Ziz Valley · Midelt",
    paragraphs: [
      "Awaken to the peaceful beauty of a Sahara sunrise and enjoy breakfast surrounded by one of the world's most extraordinary landscapes.",
      "Depart on a scenic journey through the magnificent Ziz Valley, where expansive palm groves contrast with rugged mountains and ancient settlements.",
    ],
    highlights: [
      "Sahara sunrise",
      "Optional desert experiences",
      "Spectacular Ziz Valley",
      "Date palm plantations",
      "Traditional Moroccan villages",
      "Dramatic mountain landscapes",
    ],
    overnight: "Midelt Region",
  },
  {
    day: 6,
    title: "The Switzerland of Morocco",
    location: "Middle Atlas Mountains · Ifrane · Fez",
    paragraphs: [
      "Discover an entirely different side of Morocco as we journey through the magnificent Middle Atlas Mountains.",
      "Travel through ancient cedar forests and visit Ifrane, affectionately known as the Switzerland of Morocco, with its charming alpine architecture and picturesque surroundings.",
      "Continue to the historic imperial city of Fez, arriving with time to relax and prepare for Shabbat.",
    ],
    highlights: [
      "Middle Atlas Mountains",
      "Ancient cedar forests",
      "Picturesque mountain villages",
      "Ifrane",
      "Arrival in Fez",
      "Elegant Friday night Shabbat dinner",
    ],
    overnight: "Fez",
  },
  {
    day: 7,
    title: "A Shabbat to Remember",
    location: "Fez",
    paragraphs: [
      "A day to slow down, reconnect and truly Exhale.",
      "Experience the warmth and beauty of Shabbat in a city that was once home to some of the greatest Torah scholars and rabbanim of Moroccan Jewry.",
      "Enjoy inspiring tefillot, exceptional gourmet Shabbat meals, meaningful conversations and wonderful company.",
      "In the afternoon, take a leisurely guided walk through the historic Jewish Mellah of Fez. Wander through its ancient streets, discover its distinctive architecture and hear fascinating stories of the once-thriving Jewish community that called this remarkable neighborhood home.",
    ],
    highlightsLabel: "The Shabbat experience",
    highlights: [
      "Shacharit and elegant Kiddush",
      "Gourmet Shabbat lunch",
      "Guided Shabbat afternoon walk through the historic Jewish Mellah",
      "Inspiring stories of Moroccan Jewish life and heritage",
      "Torah discussions and afternoon relaxation",
      "Mincha and Seudah Shlishit",
      "Havdalah and Melave Malka",
    ],
    overnight: "Fez",
  },
  {
    day: 8,
    title: "In the Footsteps of Our Tzadikim",
    location: "Fez",
    paragraphs: [
      "Step into one of the world's most fascinating ancient cities, where centuries of Torah, history, craftsmanship and tradition come together.",
      "Discover the extraordinary legacy of Moroccan Jewry as we visit historic synagogues, explore the ancient Jewish quarter and daven at the resting places of revered tzadikim.",
    ],
    highlights: [
      "Kever of Rabbi Yehuda Ben Attar",
      "Kever of Solika HaTzadeket",
      "Historic Jewish cemetery and Kivrei Tzadikim",
      "Ibn Danan Synagogue",
      "Historic Jewish Mellah",
      "Royal Palace gates",
      "UNESCO-listed ancient medina",
      "Traditional leather tanneries",
      "Authentic pottery and mosaic workshops",
    ],
    overnight: "Fez",
  },
  {
    day: 9,
    title: "The Imperial Splendor of Meknes",
    location: "Meknes · Marrakech",
    paragraphs: [
      "Discover Meknes, one of Morocco's four imperial cities, renowned for its monumental architecture, magnificent gateways and fascinating history.",
      "Explore the legacy of its historic Jewish community before continuing through the Moroccan countryside toward Marrakech.",
    ],
    highlights: [
      "Historic imperial city of Meknes",
      "Bab Mansour gateway",
      "Historic Jewish quarter",
      "Moroccan royal architecture",
      "Scenic Moroccan countryside",
    ],
    overnight: "Marrakech",
  },
  {
    day: 10,
    title: "The Atlantic Coast & the Legacy of Rabbi Chaim Pinto",
    location: "Essaouira · Mogador",
    paragraphs: [
      "Journey to the enchanting coastal city of Essaouira, where whitewashed buildings, blue fishing boats and ancient seaside fortifications overlook the magnificent Atlantic Ocean.",
      "Once home to a thriving Jewish community, Essaouira holds a remarkable place in Moroccan Jewish history.",
      "Discover its spiritual heritage, charming streets, vibrant artisan culture and refreshing coastal atmosphere.",
    ],
    highlights: [
      "Kever of Rabbi Chaim Pinto",
      "Rabbi Chaim Pinto's historic home and synagogue",
      "Bayt Dakira Jewish Heritage Museum",
      "Historic Jewish Mellah",
      "UNESCO-listed medina",
      "Picturesque fishing harbor",
      "Historic coastal fortifications",
      "Leisurely shopping and oceanfront relaxation",
    ],
    after: [
      "As the sun sets over the Atlantic, celebrate our extraordinary journey with an elegant gourmet kosher farewell dinner.",
    ],
    overnight: "Essaouira",
  },
  {
    day: 11,
    title: "One Last Moment to Exhale",
    location: "Essaouira · Departure",
    paragraphs: [
      "Awaken to the peaceful sounds of the Atlantic Ocean and enjoy a leisurely breakfast.",
      "Take a final moment to appreciate the beauty of Morocco before our transfer to Marrakech Airport for our journey home.",
      "Return with unforgettable memories, meaningful connections and a newfound appreciation for this extraordinary country.",
      "From majestic mountains to ancient imperial cities, from the golden dunes of the Sahara to the shores of the Atlantic, this has been a journey unlike any other.",
    ],
    signoff: "Until our next adventure, Exhale.",
  },
];
