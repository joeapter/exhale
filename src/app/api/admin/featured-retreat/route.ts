import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { FEATURED_RETREAT_KEY } from "@/lib/site-settings";
import { PUBLIC_RETREAT_STATUSES, retreatWhen } from "@/lib/featured-retreat";
import { revalidateRetreatPages } from "@/lib/retreat-cache";

// GET: the current pick ("auto" or a retreat id) plus the trips that can be featured.
export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [setting, retreats] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { key: FEATURED_RETREAT_KEY } }),
    prisma.retreat.findMany({
      where: { status: { in: PUBLIC_RETREAT_STATUSES }, startDate: { gt: new Date() } },
      orderBy: { startDate: "asc" },
      select: { id: true, title: true, status: true, startDate: true, endDate: true, dateLabel: true },
    }),
  ]);

  return NextResponse.json({
    featured: setting?.value || "auto",
    retreats: retreats.map((r) => ({ id: r.id, title: r.title, status: r.status, when: retreatWhen(r) })),
  });
}

const schema = z.object({ featured: z.string().min(1) });

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const { featured } = parsed.data;
  if (featured !== "auto") {
    const exists = await prisma.retreat.findFirst({
      where: { id: featured, status: { in: PUBLIC_RETREAT_STATUSES } },
      select: { id: true },
    });
    if (!exists) return NextResponse.json({ error: "That trip isn't public." }, { status: 400 });
  }

  await prisma.siteSettings.upsert({
    where: { key: FEATURED_RETREAT_KEY },
    update: { value: featured },
    create: { key: FEATURED_RETREAT_KEY, value: featured },
  });

  revalidateRetreatPages();
  return NextResponse.json({ featured });
}
