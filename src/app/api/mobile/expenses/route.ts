import { NextRequest, NextResponse } from "next/server";
import { getMobileSession } from "@/lib/mobile-auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const createSchema = z.object({
  description: z.string().min(1),
  amount: z.number().int().positive(),
  category: z.string().nullable().optional(),
  date: z.string(),
  retreatId: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
  receiptId: z.string().nullable().optional(),
});

export async function GET(req: NextRequest) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(req.url);
  const retreatId = url.searchParams.get("retreatId");

  const expenses = await prisma.expense.findMany({
    where: retreatId ? { retreatId } : {},
    orderBy: { date: "desc" },
    include: {
      retreat: { select: { id: true, title: true } },
      receipt: true,
    },
  });

  return NextResponse.json({ expenses });
}

export async function POST(req: NextRequest) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = createSchema.parse(await req.json());

    const expense = await prisma.$transaction(async (tx) => {
      const created = await tx.expense.create({
        data: {
          description: body.description,
          amount: body.amount,
          category: body.category ?? null,
          date: new Date(body.date),
          retreatId: body.retreatId ?? null,
          notes: body.notes ?? null,
          receiptId: body.receiptId ?? null,
        },
        include: { retreat: { select: { id: true, title: true } }, receipt: true },
      });

      // Mark receipt as allocated if linked
      if (body.receiptId) {
        await tx.pendingReceipt.update({
          where: { id: body.receiptId },
          data: { status: "ALLOCATED", reviewedAt: new Date() },
        });
      }

      return created;
    });

    return NextResponse.json({ expense }, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) return NextResponse.json({ error: "Invalid data." }, { status: 400 });
    console.error("Create expense error:", err);
    return NextResponse.json({ error: "Failed to create expense." }, { status: 500 });
  }
}
