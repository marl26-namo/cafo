import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { createAdminSession, adminCookieName, adminSessionDurationSeconds, revokeAdminSession } from "@/app/lib/admin-auth";
import { verifyAdminPassword, verifyUnknownAdminPassword } from "@/app/lib/admin-password.mjs";
import { adminUsers } from "@/app/lib/db/schema";
import { db } from "@/app/lib/db";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  }
  const { email, password } = body as { email?: unknown; password?: unknown };
  if (typeof email !== "string" || typeof password !== "string" || password.length > 128) {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  }
  if (!db) return NextResponse.json({ error: "Admin login is unavailable until the database is configured" }, { status: 503 });

  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail.length > 254 || !emailPattern.test(normalizedEmail)) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }
  const [user] = await db.select().from(adminUsers).where(eq(adminUsers.email, normalizedEmail)).limit(1);
  const validPassword = user
    ? await verifyAdminPassword(password, user.passwordHash)
    : await verifyUnknownAdminPassword(password);
  if (!user || !user.isActive || !validPassword) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  await db.update(adminUsers).set({ lastLoginAt: new Date() }).where(eq(adminUsers.id, user.id));
  const session = await createAdminSession(user.id);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName, session.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    expires: session.expiresAt,
    maxAge: adminSessionDurationSeconds,
  });
  return response;
}

export async function DELETE() {
  const cookieStore = await cookies();
  const token = cookieStore.get(adminCookieName)?.value ?? "";
  const response = NextResponse.json({ ok: true });
  await revokeAdminSession(token);
  response.cookies.set(adminCookieName, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  return response;
}
