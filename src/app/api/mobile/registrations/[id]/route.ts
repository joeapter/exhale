import { NextRequest, NextResponse } from "next/server";
import { getMobileSession } from "@/lib/mobile-auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const registration = await prisma.registration.findUnique({
    where: { id },
    include: {
      retreat: { select: { id: true, title: true, startDate: true, endDate: true, location: true } },
      package: true,
      payments: { orderBy: { createdAt: "desc" } },
      room: true,
    },
  });

  if (!registration) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ registration });
}
