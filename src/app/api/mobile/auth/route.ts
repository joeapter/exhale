import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { signMobileToken } from "@/lib/mobile-auth";
import bcrypt from "bcryptjs";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = schema.parse(body);

    try {
      const admin = await prisma.adminUser.findUnique({ where: { email } });
      if (admin) {
        const valid = await bcrypt.compare(password, admin.password);
        if (!valid) return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
        const token = await signMobileToken({ id: admin.id, email: admin.email, role: admin.role });
        return NextResponse.json({ token, user: { id: admin.id, email: admin.email, name: admin.name, role: admin.role } });
      }
    } catch {
      // DB unavailable, try env fallback
    }

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;
    if (!adminEmail || !adminPasswordHash || email !== adminEmail) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }
    const valid = await bcrypt.compare(password, adminPasswordHash);
    if (!valid) return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });

    const token = await signMobileToken({ id: "admin", email: adminEmail, role: "SUPER_ADMIN" });
    return NextResponse.json({ token, user: { id: "admin", email: adminEmail, name: "Admin", role: "SUPER_ADMIN" } });
  } catch (err) {
    if (err instanceof z.ZodError) return NextResponse.json({ error: "Invalid data." }, { status: 400 });
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
