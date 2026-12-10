import { NextRequest } from "next/server";
import { SignJWT, jwtVerify } from "jose";

const MOBILE_JWT_SECRET = new TextEncoder().encode(
  process.env.MOBILE_JWT_SECRET ?? process.env.ADMIN_JWT_SECRET ?? "exhale-dev-secret-change-in-production"
);

export interface MobileSession {
  id: string;
  email: string;
  role: string;
}

export async function signMobileToken(payload: MobileSession): Promise<string> {
  return new SignJWT(payload as unknown as Record<string, unknown>)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(MOBILE_JWT_SECRET);
}

export async function getMobileSession(req: NextRequest): Promise<MobileSession | null> {
  const auth = req.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return null;
  const token = auth.slice(7);
  try {
    const { payload } = await jwtVerify(token, MOBILE_JWT_SECRET);
    return payload as unknown as MobileSession;
  } catch {
    return null;
  }
}
