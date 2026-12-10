import { NextRequest, NextResponse } from "next/server";
import { getMobileSession } from "@/lib/mobile-auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(req.url);
  const status = url.searchParams.get("status") ?? "UNREVIEWED";

  const receipts = await prisma.pendingReceipt.findMany({
    where: { status: status as never },
    orderBy: { uploadedAt: "desc" },
    include: { expense: { include: { retreat: { select: { id: true, title: true } } } } },
  });

  return NextResponse.json({ receipts });
}
