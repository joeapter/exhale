import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { parseSiteTheme } from "@/lib/site-settings";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const setting = await prisma.siteSettings.findUnique({
    where: { key: "theme" },
  });
  return NextResponse.json({ theme: parseSiteTheme(setting?.value) });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const theme = parseSiteTheme(body.theme);

  await prisma.siteSettings.upsert({
    where: { key: "theme" },
    update: { value: theme },
    create: { key: "theme", value: theme },
  });

  revalidatePath("/", "layout");
  revalidatePath("/retreat");
  revalidatePath("/retreats");
  revalidatePath("/retreats/[slug]", "page");

  return NextResponse.json({ theme });
}
