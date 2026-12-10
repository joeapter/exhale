import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: retreatId } = await params;

  const retreat = await prisma.retreat.findUnique({ where: { id: retreatId }, select: { id: true } });
  if (!retreat) return NextResponse.json({ error: "Retreat not found" }, { status: 404 });

  const count = await prisma.retreatPackage.count({ where: { retreatId } });

  const pkg = await prisma.retreatPackage.create({
    data: {
      retreatId,
      name: "New Option",
      fullPrice: 0,
      depositAmount: 0,
      capacity: 1,
      available: 1,
      sortOrder: count,
    },
  });

  return NextResponse.json(pkg);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: retreatId } = await params;
  const { packageId } = await req.json();

  if (!packageId) return NextResponse.json({ error: "packageId required" }, { status: 400 });

  const pkg = await prisma.retreatPackage.findFirst({ where: { id: packageId, retreatId } });
  if (!pkg) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.retreatPackage.delete({ where: { id: packageId } });

  return NextResponse.json({ ok: true });
}
