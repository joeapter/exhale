import { NextRequest, NextResponse } from "next/server";
import { getMobileSession } from "@/lib/mobile-auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  description: z.string().min(1),
  amount: z.number().int().positive(),
  category: z.string().nullable().optional(),
  date: z.string(),
  retreatId: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
});

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  try {
    const body = schema.parse(await req.json());

    const result = await prisma.$transaction(async (tx) => {
      const expense = await tx.expense.create({
        data: {
          description: body.description,
          amount: body.amount,
          category: body.category ?? null,
          date: new Date(body.date),
          retreatId: body.retreatId ?? null,
          notes: body.notes ?? null,
          receiptId: id,
        },
      });

      const receipt = await tx.pendingReceipt.update({
        where: { id },
        data: { status: "ALLOCATED", reviewedAt: new Date() },
      });

      return { expense, receipt };
    });

    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof z.ZodError) return NextResponse.json({ error: "Invalid data." }, { status: 400 });
    console.error("Allocate receipt error:", err);
    return NextResponse.json({ error: "Failed to allocate receipt." }, { status: 500 });
  }
}
