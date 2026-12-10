export type HomeContentField = {
  key: string;
  label: string;
  section: string;
  type: "TEXT" | "RICHTEXT";
  defaultValue: string;
};

export const HOME_CONTENT_FIELDS: HomeContentField[] = [
  {
    key: "home.hero.eyebrow",
    label: "Hero announcement",
    section: "Hero",
    type: "TEXT",
    defaultValue: "New retreat dates coming soon",
  },
  {
    key: "home.hero.titleLine1",
    label: "Hero title — first line",
    section: "Hero",
    type: "TEXT",
    defaultValue: "Exhale.",
  },
  {
    key: "home.hero.titleLine2",
    label: "Hero title — italic line",
    section: "Hero",
    type: "TEXT",
    defaultValue: "Finally.",
  },
  {
    key: "home.hero.body",
    label: "Hero description",
    section: "Hero",
    type: "RICHTEXT",
    defaultValue:
      "A luxury forest retreat for women. A few days to rest, reconnect, and exhale.",
  },
  {
    key: "home.intro.eyebrow",
    label: "Section label",
    section: "What is EXHALE",
    type: "TEXT",
    defaultValue: "What is EXHALE",
  },
  {
    key: "home.intro.titleLine1",
    label: "Heading — first line",
    section: "What is EXHALE",
    type: "TEXT",
    defaultValue: "Not a program.",
  },
  {
    key: "home.intro.titleLine2",
    label: "Heading — italic line",
    section: "What is EXHALE",
    type: "TEXT",
    defaultValue: "A few days to breathe.",
  },
  {
    key: "home.intro.body1",
    label: "First paragraph",
    section: "What is EXHALE",
    type: "RICHTEXT",
    defaultValue:
      "EXHALE North is a luxury forest retreat for women in Northern Israel. A total nervous system reset. A few days of genuine rest — beautiful food, quiet trees, and the company of women who understand.",
  },
  {
    key: "home.intro.body2",
    label: "Second paragraph",
    section: "What is EXHALE",
    type: "RICHTEXT",
    defaultValue:
      "We've curated an amazing, inspirational program that will revive your body and soul.",
  },
  {
    key: "home.intro.linkLabel",
    label: "About link text",
    section: "What is EXHALE",
    type: "TEXT",
    defaultValue: "Our story",
  },
  {
    key: "home.experience.eyebrow",
    label: "Section label",
    section: "What to expect",
    type: "TEXT",
    defaultValue: "What to expect",
  },
  {
    key: "home.experience.titleLine1",
    label: "Heading — first line",
    section: "What to expect",
    type: "TEXT",
    defaultValue: "Everything considered.",
  },
  {
    key: "home.experience.titleLine2",
    label: "Heading — italic line",
    section: "What to expect",
    type: "TEXT",
    defaultValue: "Nothing required of you.",
  },
  {
    key: "home.experience.1.number",
    label: "Item 1 number",
    section: "What to expect",
    type: "TEXT",
    defaultValue: "01",
  },
  {
    key: "home.experience.1.title",
    label: "Item 1 title",
    section: "What to expect",
    type: "TEXT",
    defaultValue: "The Place",
  },
  {
    key: "home.experience.1.body",
    label: "Item 1 description",
    section: "What to expect",
    type: "RICHTEXT",
    defaultValue:
      "A secluded forest setting in Northern Israel — luxury furnished tents, natural wood, soft canvas, warm lantern light, and breathtaking views beneath the pines.",
  },
  {
    key: "home.experience.2.number",
    label: "Item 2 number",
    section: "What to expect",
    type: "TEXT",
    defaultValue: "02",
  },
  {
    key: "home.experience.2.title",
    label: "Item 2 title",
    section: "What to expect",
    type: "TEXT",
    defaultValue: "The Food",
  },
  {
    key: "home.experience.2.body",
    label: "Item 2 description",
    section: "What to expect",
    type: "RICHTEXT",
    defaultValue:
      "Nourishing, freshly made on site, with the highest kashrus standards. We eat together slowly — under the trees.",
  },
  {
    key: "home.experience.3.number",
    label: "Item 3 number",
    section: "What to expect",
    type: "TEXT",
    defaultValue: "03",
  },
  {
    key: "home.experience.3.title",
    label: "Item 3 title",
    section: "What to expect",
    type: "TEXT",
    defaultValue: "The Experience",
  },
  {
    key: "home.experience.3.body",
    label: "Item 3 description",
    section: "What to expect",
    type: "RICHTEXT",
    defaultValue:
      "A thoughtful blend of soul-stirring workshops, journaling, therapeutic art, yoga, holistic body treatments, cozy bonfire Kumzits, and music beneath the trees.",
  },
  {
    key: "home.atmosphere.titleLine1",
    label: "Second hero — first line",
    section: "Second hero",
    type: "TEXT",
    defaultValue: "Exhale North",
  },
  {
    key: "home.atmosphere.titleLine2",
    label: "Second hero — italic line",
    section: "Second hero",
    type: "TEXT",
    defaultValue: "Forest. Northern Israel.",
  },
  {
    key: "home.whisper.title",
    label: "Waitlist strip heading",
    section: "Whisper mode",
    type: "TEXT",
    defaultValue: "Join the wait list to find out more details.",
  },
];

export const HOME_CONTENT_DEFAULTS = Object.fromEntries(
  HOME_CONTENT_FIELDS.map((field) => [field.key, field.defaultValue])
) as Record<string, string>;

