import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  archivePublished: z.boolean(),
  archiveTheme: z.enum(["desert", "forest"]),
  archiveHeroImage: z.string(),
  archiveSummary: z.string(),
  archiveQuote: z.string(),
  archiveQuoteName: z.string(),
  archiveMedia: z.array(
    z.object({
      type: z.enum(["image", "video"]),
      url: z.string().min(1),
      caption: z.string().optional(),
    })
  ),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await params;
    const data = schema.parse(await req.json());
    await prisma.retreat.update({
      where: { id },
      data: {
        archivePublished: data.archivePublished,
        archiveTheme: data.archiveTheme,
        archiveHeroImage: data.archiveHeroImage || null,
        archiveSummary: data.archiveSummary || null,
        archiveQuote: data.archiveQuote || null,
        archiveQuoteName: data.archiveQuoteName || null,
        archiveMedia: data.archiveMedia,
      },
    });

    revalidatePath("/past-retreats");
    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: err.issues[0]?.message ?? "Invalid archive data." },
        { status: 400 }
      );
    }
    console.error("Past retreat archive save error:", err);
    return NextResponse.json({ error: "Failed to save archive." }, { status: 500 });
  }
}

