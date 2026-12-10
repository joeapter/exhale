import { NextRequest, NextResponse } from "next/server";
import { getMobileSession } from "@/lib/mobile-auth";
import { prisma } from "@/lib/prisma";
import { put } from "@vercel/blob";

export async function POST(req: NextRequest) {
  const session = await getMobileSession(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    const notes = form.get("notes") as string | null;

    if (!file) return NextResponse.json({ error: "No file provided." }, { status: 400 });
    if (!file.type.startsWith("image/")) return NextResponse.json({ error: "File must be an image." }, { status: 400 });
    if (file.size > 10 * 1024 * 1024) return NextResponse.json({ error: "File must be under 10 MB." }, { status: 400 });

    const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
    const blob = await put(`receipts/${Date.now()}.${ext}`, file, {
      access: "public",
      contentType: file.type,
    });

    const receipt = await prisma.pendingReceipt.create({
      data: {
        imageUrl: blob.url,
        notes: notes ?? null,
      },
    });

    return NextResponse.json({ receipt }, { status: 201 });
  } catch (err) {
    console.error("Receipt upload error:", err);
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
