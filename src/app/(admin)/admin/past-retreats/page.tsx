import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PastRetreatsEditor from "./PastRetreatsEditor";

export default async function AdminPastRetreatsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const retreats = await prisma.retreat.findMany({
    orderBy: { startDate: "desc" },
    select: {
      id: true,
      title: true,
      location: true,
      startDate: true,
      endDate: true,
      archivePublished: true,
      archiveTheme: true,
      archiveHeroImage: true,
      archiveSummary: true,
      archiveQuote: true,
      archiveQuoteName: true,
      archiveMedia: true,
    },
  });

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-10">
      <div className="mb-10">
        <h1
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontWeight: 300,
            fontSize: "2.25rem",
            color: "var(--color-espresso)",
          }}
        >
          Past Retreats
        </h1>
        <p
          className="mt-2"
          style={{
            fontFamily: "Jost",
            fontWeight: 300,
            fontSize: "0.875rem",
            color: "var(--color-taupe-light)",
          }}
        >
          Preserve each retreat&apos;s theme, hero, testimonial, photos, and
          videos for the public archive.
        </p>
      </div>
      <PastRetreatsEditor
        retreats={retreats.map((retreat) => ({
          ...retreat,
          startDate: retreat.startDate.toISOString(),
          endDate: retreat.endDate.toISOString(),
        }))}
      />
    </div>
  );
}

