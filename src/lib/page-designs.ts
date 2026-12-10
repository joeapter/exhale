// Page designs a trip can use (Retreat.pageDesign). Safe to import in client components.
export const PAGE_DESIGNS = [
  { id: "standard", label: "Standard retreat page" },
  { id: "morocco", label: "Morocco brochure" },
] as const;

export type PageDesign = (typeof PAGE_DESIGNS)[number]["id"];

export function parsePageDesign(value: unknown): PageDesign {
  return PAGE_DESIGNS.some((d) => d.id === value) ? (value as PageDesign) : "standard";
}
