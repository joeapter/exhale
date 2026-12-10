import { NextRequest, NextResponse } from "next/server";
import { getMobileSession } from "@/lib/mobile-auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const receipt = await prisma.pendingReceipt.update({
    where: { id },
    data: { status: "DISMISSED", reviewedAt: new Date() },
  });

  return NextResponse.json({ receipt });
}
