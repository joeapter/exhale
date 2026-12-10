import { NextRequest, NextResponse } from "next/server";
import { getMobileSession } from "@/lib/mobile-auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(req.url);
  const retreatId = url.searchParams.get("retreatId");
  const status = url.searchParams.get("status");

  const registrations = await prisma.registration.findMany({
    where: {
      ...(retreatId ? { retreatId } : {}),
      ...(status ? { status: status as never } : {}),
    },
    orderBy: { createdAt: "desc" },
    include: {
      retreat: { select: { id: true, title: true, startDate: true, endDate: true } },
      package: { select: { id: true, name: true, fullPrice: true } },
    },
  });

  return NextResponse.json({ registrations });
}
