import { NextRequest, NextResponse } from "next/server";
import { getMobileSession } from "@/lib/mobile-auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const retreats = await prisma.retreat.findMany({
    orderBy: { startDate: "desc" },
    include: {
      packages: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
      _count: { select: { registrations: true } },
      budget: true,
    },
  });

  return NextResponse.json({ retreats });
}
