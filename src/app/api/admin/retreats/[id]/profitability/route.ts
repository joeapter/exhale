import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const [retreat, budget] = await Promise.all([
    prisma.retreat.findUnique({
      where: { id },
      include: {
        packages: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
        registrations: { where: { status: { in: ["PENDING", "CONFIRMED"] } }, include: { package: true } },
        expenses: true,
      },
    }),
    prisma.retreatBudget.findUnique({
      where: { retreatId: id },
      include: { facilitatorCosts: true },
    }),
  ]);

  if (!retreat) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const fixedCosts = budget
    ? budget.hotelBuyout + budget.foodBudget + budget.decorBudget + budget.miscBudget +
      budget.facilitatorCosts.reduce((sum, f) => sum + f.cost, 0)
    : 0;

  const actualExpenses = retreat.expenses.reduce((sum, e) => sum + e.amount, 0);
  const fullRevenue = retreat.packages.reduce((sum, p) => sum + p.fullPrice * p.capacity, 0);
  const confirmedRevenue = retreat.registrations.reduce((sum, r) => sum + (r.package?.fullPrice ?? 0), 0);
  const totalCapacity = retreat.packages.reduce((sum, p) => sum + p.capacity, 0);
  const blendedPrice = totalCapacity > 0 ? fullRevenue / totalCapacity : 0;
  const overallBreakEven = fixedCosts > 0 && blendedPrice > 0 ? Math.ceil(fixedCosts / blendedPrice) : null;

  const packageBreakdown = retreat.packages.map((p) => ({
    id: p.id,
    name: p.name,
    fullPrice: p.fullPrice,
    capacity: p.capacity,
    available: p.available,
    registered: retreat.registrations.filter((r) => r.packageId === p.id).length,
    breakEvenCount: fixedCosts > 0 && p.fullPrice > 0 ? Math.ceil(fixedCosts / p.fullPrice) : null,
  }));

  return NextResponse.json({
    profitability: {
      fixedCosts,
      actualExpenses,
      fullRevenue,
      confirmedRevenue,
      projectedProfit: fullRevenue - fixedCosts,
      currentProfit: confirmedRevenue - fixedCosts,
      totalCapacity,
      confirmedRegistrations: retreat.registrations.length,
      overallBreakEven,
      packageBreakdown,
      budget,
    },
  });
}
