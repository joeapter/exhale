import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import MoroccoTripPage from "@/components/morocco/MoroccoTripPage";
import { MOROCCO_FALLBACK_TRIP, MOROCCO_SLUG } from "@/lib/morocco";

export const metadata: Metadata = {
  title: "Morocco 2027",
  description:
    "An EXHALE journey through Morocco in May 2027: Marrakech, the Atlas Mountains, the Sahara, Fez, Meknes and Essaouira, with gourmet kosher cuisine and a beautiful Shabbat. Register priority interest.",
};

// Short link. Once the morocco-2027 trip exists in admin, its page lives at
// /retreats/morocco-2027; until then this shows the built-in content.
export default async function MoroccoShortLink() {
  const retreat = await prisma.retreat
    .findUnique({ where: { slug: MOROCCO_SLUG }, select: { status: true } })
    .catch(() => null);

  if (retreat) {
    if (["INTEREST", "PUBLISHED", "SOLD_OUT"].includes(retreat.status)) redirect(`/retreats/${MOROCCO_SLUG}`);
    notFound(); // hidden in admin (draft, completed or canceled)
  }

  return <MoroccoTripPage trip={MOROCCO_FALLBACK_TRIP} />;
}
