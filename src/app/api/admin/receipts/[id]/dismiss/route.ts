import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const receipt = await prisma.pendingReceipt.update({
    where: { id },
    data: { status: "DISMISSED", reviewedAt: new Date() },
  });

  return NextResponse.json({ receipt });
}
