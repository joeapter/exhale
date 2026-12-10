import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { HOME_CONTENT_FIELDS } from "@/lib/home-content-fields";

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body: {
      values?: Record<string, string>;
      whisperMode?: boolean;
    } = await req.json();
    const fields = new Map(HOME_CONTENT_FIELDS.map((field) => [field.key, field]));
    const values = body.values ?? {};

    await Promise.all(
      Object.entries(values).map(([key, value]) => {
        const field = fields.get(key);
        if (!field || typeof value !== "string") {
          throw new Error(`Unknown content field: ${key}`);
        }
        return prisma.siteContent.upsert({
          where: { key },
          update: { value },
          create: {
            key,
            label: field.label,
            value,
            type: field.type,
          },
        });
      })
    );

    if (typeof body.whisperMode === "boolean") {
      await prisma.siteSettings.upsert({
        where: { key: "whisper_mode" },
        update: { value: String(body.whisperMode) },
        create: { key: "whisper_mode", value: String(body.whisperMode) },
      });
    }

    revalidatePath("/");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Content save error:", err);
    return NextResponse.json({ error: "Failed to save." }, { status: 500 });
  }
}
