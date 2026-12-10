import { NextRequest, NextResponse } from "next/server";
import { getMobileSession } from "@/lib/mobile-auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const facilitatorSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  cost: z.number().int().min(0),
});

const budgetSchema = z.object({
  hotelBuyout: z.number().int().min(0),
  foodBudget: z.number().int().min(0),
  decorBudget: z.number().int().min(0),
  miscBudget: z.number().int().min(0),
  notes: z.string().nullable().optional(),
  facilitatorCosts: z.array(facilitatorSchema),
});

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const budget = await prisma.retreatBudget.findUnique({
    where: { retreatId: id },
    include: { facilitatorCosts: true },
  });

  return NextResponse.json({ budget });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  try {
    const body = budgetSchema.parse(await req.json());

    const budget = await prisma.$transaction(async (tx) => {
      const existing = await tx.retreatBudget.findUnique({ where: { retreatId: id } });

      if (existing) {
        await tx.budgetFacilitator.deleteMany({ where: { budgetId: existing.id } });
        return tx.retreatBudget.update({
          where: { retreatId: id },
          data: {
            hotelBuyout: body.hotelBuyout,
            foodBudget: body.foodBudget,
            decorBudget: body.decorBudget,
            miscBudget: body.miscBudget,
            notes: body.notes ?? null,
            facilitatorCosts: {
              create: body.facilitatorCosts.map((f) => ({ name: f.name, cost: f.cost })),
            },
          },
          include: { facilitatorCosts: true },
        });
      }

      return tx.retreatBudget.create({
        data: {
          retreatId: id,
          hotelBuyout: body.hotelBuyout,
          foodBudget: body.foodBudget,
          decorBudget: body.decorBudget,
          miscBudget: body.miscBudget,
          notes: body.notes ?? null,
          facilitatorCosts: {
            create: body.facilitatorCosts.map((f) => ({ name: f.name, cost: f.cost })),
          },
        },
        include: { facilitatorCosts: true },
      });
    });

    return NextResponse.json({ budget });
  } catch (err) {
    if (err instanceof z.ZodError) return NextResponse.json({ error: "Invalid data." }, { status: 400 });
    console.error("Budget save error:", err);
    return NextResponse.json({ error: "Failed to save budget." }, { status: 500 });
  }
}
