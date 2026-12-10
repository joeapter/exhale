import { NextRequest, NextResponse } from "next/server";
import { getMobileSession } from "@/lib/mobile-auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const retreat = await prisma.retreat.findUnique({
    where: { id },
    include: {
      packages: { orderBy: { sortOrder: "asc" } },
      registrations: {
        orderBy: { createdAt: "desc" },
        include: { package: true },
      },
      expenses: { orderBy: { date: "desc" } },
      budget: { include: { facilitatorCosts: true } },
      _count: { select: { registrations: true } },
    },
  });

  if (!retreat) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ retreat });
}
