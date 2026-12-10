import { revalidatePath } from "next/cache";

export function revalidateRetreatPages(slug?: string) {
  // The layout shows the featured trip in the nav, so refresh every public page.
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/retreat");
  revalidatePath("/retreats");
  revalidatePath("/retreats/[slug]", "page");
  revalidatePath("/register/[retreatSlug]", "page");

  if (slug) {
    revalidatePath(`/retreats/${slug}`);
    revalidatePath(`/register/${slug}`);
  }
}
