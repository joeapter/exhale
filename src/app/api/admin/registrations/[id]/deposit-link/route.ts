import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createPaymentToken, cancelOpenBalancePaymentLinks } from "@/lib/payment-links";
import { getSiteUrl, isStripeConfigured } from "@/lib/stripe";

const ADMIN_DEPOSIT_HOURS = 24;

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isStripeConfigured()) {
    return NextResponse.json({ error: "Stripe is not configured." }, { status: 503 });
  }

  const { id } = await params;

  const registration = await prisma.registration.findUnique({
    where: { id },
    include: {
      package: { select: { depositAmount: true, available: true, capacity: true } },
      retreat: { select: { id: true, spotsRemaining: true, capacity: true, status: true } },
    },
  });

  if (!registration) return NextResponse.json({ error: "Registration not found." }, { status: 404 });
  if (registration.isStaff) return NextResponse.json({ error: "Staff registrations cannot accept payment." }, { status: 400 });
  if (registration.paymentType !== "DEPOSIT") return NextResponse.json({ error: "This registration is not a deposit reservation." }, { status: 400 });

  const depositAmount = registration.package?.depositAmount ?? registration.amountDue;
  if (registration.amountPaid >= depositAmount) {
    return NextResponse.json({ error: "Deposit has already been paid." }, { status: 400 });
  }

  // If the hold expired (RELEASED), re-hold the spot
  if (registration.inventoryStatus === "RELEASED") {
    const retreat = registration.retreat;
    if (retreat.spotsRemaining <= 0) {
      return NextResponse.json({ error: "No spots remaining — the retreat is full." }, { status: 409 });
    }
    if (registration.package && registration.package.available <= 0) {
      return NextResponse.json({ error: "This accommodation option is fully booked." }, { status: 409 });
    }

    await prisma.$transaction(async (tx) => {
      await tx.registration.update({
        where: { id },
        data: {
          status: "PENDING",
          inventoryStatus: "HELD",
          holdExpiresAt: new Date(Date.now() + ADMIN_DEPOSIT_HOURS * 60 * 60 * 1000),
        },
      });
      await tx.retreat.update({
        where: { id: retreat.id },
        data: {
          spotsRemaining: { decrement: 1 },
          ...(retreat.status === "SOLD_OUT" ? { status: "PUBLISHED" as const } : {}),
        },
      });
      if (registration.packageId) {
        await tx.retreatPackage.update({
          where: { id: registration.packageId },
          data: { available: { decrement: 1 } },
        });
      }
    });
  } else if (registration.inventoryStatus !== "HELD") {
    return NextResponse.json({ error: "This registration cannot accept a deposit link." }, { status: 400 });
  }

  // Cancel any existing open deposit links
  const oldLinks = await prisma.paymentLink.findMany({
    where: { registrationId: id, kind: "DEPOSIT", status: "OPEN" },
    select: { stripeSessionId: true },
  });
  for (const old of oldLinks) {
    if (!old.stripeSessionId) continue;
    try {
      const { getStripe } = await import("@/lib/stripe");
      await getStripe().checkout.sessions.expire(old.stripeSessionId);
    } catch { /* already expired */ }
  }
  await prisma.paymentLink.updateMany({
    where: { registrationId: id, kind: "DEPOSIT", status: "OPEN" },
    data: { status: "CANCELED" },
  });

  const link = await prisma.paymentLink.create({
    data: {
      token: createPaymentToken(),
      registrationId: id,
      createdById: session.id,
      kind: "DEPOSIT",
      amount: depositAmount,
      expiresAt: new Date(Date.now() + ADMIN_DEPOSIT_HOURS * 60 * 60 * 1000),
    },
  });

  return NextResponse.json({
    url: `${getSiteUrl()}/pay/${link.token}`,
    expiresAt: link.expiresAt,
    amount: link.amount,
  });
}
