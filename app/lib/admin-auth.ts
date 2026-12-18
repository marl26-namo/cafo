import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { and, eq, gt, lte } from "drizzle-orm";
import { adminSessions, adminUsers, type AdminRole } from "@/app/lib/db/schema";
import { db } from "@/app/lib/db";

export const adminCookieName = "cafo_admin";
export const adminSessionDurationSeconds = 60 * 60 * 12;

export type CurrentAdmin = {
  id: string;
  email: string;
  role: AdminRole;
};

function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createAdminSession(userId: string) {
  if (!db) throw new Error("DATABASE_URL is required for admin login.");
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + adminSessionDurationSeconds * 1000);
  await db.delete(adminSessions).where(lte(adminSessions.expiresAt, new Date()));
  await db.insert(adminSessions).values({ userId, tokenHash: hashSessionToken(token), expiresAt });
  return { token, expiresAt };
}

export async function getCurrentAdmin(): Promise<CurrentAdmin | null> {
  const token = (await cookies()).get(adminCookieName)?.value;
  if (!token || !db) return null;

  const [session] = await db
    .select({ id: adminUsers.id, email: adminUsers.email, role: adminUsers.role })
    .from(adminSessions)
    .innerJoin(adminUsers, eq(adminSessions.userId, adminUsers.id))
    .where(and(
      eq(adminSessions.tokenHash, hashSessionToken(token)),
      gt(adminSessions.expiresAt, new Date()),
      eq(adminUsers.isActive, true),
    ))
    .limit(1);

  return session ?? null;
}

export async function revokeAdminSession(token: string) {
  if (!token || !db) return;
  await db.delete(adminSessions).where(eq(adminSessions.tokenHash, hashSessionToken(token)));
}

export async function isAuthenticated() {
  return !!await getCurrentAdmin();
}

export async function isAdmin() {
  return (await getCurrentAdmin())?.role === "admin";
}
