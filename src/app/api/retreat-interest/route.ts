import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendRetreatInterestNotification } from "@/lib/email";
import { retreatWhen } from "@/lib/featured-retreat";

// Expressions of interest for "Coming soon" trips. No booking, no payment.
const schema = z.object({
  retreatSlug: z.string().trim().min(1).max(120).regex(/^[a-z0-9-]+$/),
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(5).max(40),
  location: z.string().trim().max(120).optional(),
  travellers: z.number().int().min(1).max(20),
  room: z.enum(["sharing", "single", "unsure"]),
  message: z.string().trim().max(2000).optional(),
});

export async function POST(req: NextRequest) {
  let data: z.infer<typeof schema>;
  try {
    data = schema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  const { retreatSlug, ...lead } = data;

  // Name the trip in the email; fall back to the slug if the DB is unreachable.
  const retreat = await prisma.retreat
    .findUnique({
      where: { slug: retreatSlug },
      select: { title: true, startDate: true, endDate: true, dateLabel: true },
    })
    .catch(() => null);
  const tripName = retreat ? `${retreat.title} · ${retreatWhen(retreat)}` : retreatSlug;

  // Save the lead (shows on /admin/subscribers with the trip's slug as source)
  // and email the details. Succeed if either works, so a lead is never lost
  // to a single failing service.
  const [saved, emailed] = await Promise.allSettled([
    prisma.mailingListSubscriber.upsert({
      where: { email: lead.email.toLowerCase() },
      update: { firstName: lead.firstName, source: retreatSlug },
      create: { email: lead.email.toLowerCase(), firstName: lead.firstName, source: retreatSlug },
    }),
    sendRetreatInterestNotification(tripName, lead),
  ]);

  if (saved.status === "rejected") console.error("Retreat interest: save failed", saved.reason);
  if (emailed.status === "rejected") console.error("Retreat interest: email failed", emailed.reason);

  if (saved.status === "rejected" && emailed.status === "rejected") {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
