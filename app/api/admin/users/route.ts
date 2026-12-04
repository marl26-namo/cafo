import { and, asc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/app/lib/admin-auth";
import { hashAdminPassword } from "@/app/lib/admin-password.mjs";
import { adminSessions, adminUsers, type AdminRole } from "@/app/lib/db/schema";
import { db } from "@/app/lib/db";

const validRoles: AdminRole[] = ["admin", "editor"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isAdminRole(value: unknown): value is AdminRole {
  return typeof value === "string" && validRoles.includes(value as AdminRole);
}

function validEmail(value: unknown): value is string {
  return typeof value === "string" && value.length <= 254 && emailPattern.test(value.trim());
}

function isUniqueViolation(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "23505";
}

async function getManagingAdmin() {
  const admin = await getCurrentAdmin();
  return admin?.role === "admin" ? admin : null;
}

export async function GET() {
  if (!await getManagingAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  if (!db) return NextResponse.json({ error: "Database is unavailable" }, { status: 503 });

  const users = await db.select({
    id: adminUsers.id,
    email: adminUsers.email,
    role: adminUsers.role,
    isActive: adminUsers.isActive,
    createdAt: adminUsers.createdAt,
    lastLoginAt: adminUsers.lastLoginAt,
  }).from(adminUsers).orderBy(asc(adminUsers.email));
  return NextResponse.json({ users });
}

export async function POST(request: Request) {
  if (!await getManagingAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  if (!db) return NextResponse.json({ error: "Database is unavailable" }, { status: 503 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid user details" }, { status: 400 });

  const { email, password, role } = body as { email?: unknown; password?: unknown; role?: unknown };
  if (!validEmail(email) || typeof password !== "string" || password.length < 12 || password.length > 128 || !isAdminRole(role)) {
    return NextResponse.json({ error: "Provide a valid email, a 12–128 character password, and a valid role" }, { status: 400 });
  }

  try {
    const [user] = await db.insert(adminUsers).values({
      email: email.trim().toLowerCase(),
      passwordHash: await hashAdminPassword(password),
      role,
    }).returning({
      id: adminUsers.id,
      email: adminUsers.email,
      role: adminUsers.role,
      isActive: adminUsers.isActive,
      createdAt: adminUsers.createdAt,
      lastLoginAt: adminUsers.lastLoginAt,
    });
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    if (isUniqueViolation(error)) return NextResponse.json({ error: "An account with that email already exists" }, { status: 409 });
    console.error("Unable to create admin user:", error);
    return NextResponse.json({ error: "Unable to create user" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const admin = await getManagingAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  if (!db) return NextResponse.json({ error: "Database is unavailable" }, { status: 503 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid user details" }, { status: 400 });

  const { id, role, isActive, password } = body as {
    id?: unknown;
    role?: unknown;
    isActive?: unknown;
    password?: unknown;
  };
  if (typeof id !== "string" || !uuidPattern.test(id)) {
    return NextResponse.json({ error: "Invalid user ID" }, { status: 400 });
  }
  if (role !== undefined && !isAdminRole(role)) {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  }
  if (isActive !== undefined && typeof isActive !== "boolean") {
    return NextResponse.json({ error: "Invalid account status" }, { status: 400 });
  }
  if (password !== undefined && (typeof password !== "string" || password.length < 12 || password.length > 128)) {
    return NextResponse.json({ error: "Password must be 12–128 characters" }, { status: 400 });
  }
  if (role === undefined && isActive === undefined && password === undefined) {
    return NextResponse.json({ error: "No changes provided" }, { status: 400 });
  }

  const passwordHash = typeof password === "string" ? await hashAdminPassword(password) : undefined;
  try {
    const result = await db.transaction(async (tx) => {
      const activeAdmins = role !== undefined || isActive !== undefined
        ? await tx.select({ id: adminUsers.id }).from(adminUsers)
          .where(and(eq(adminUsers.role, "admin"), eq(adminUsers.isActive, true)))
          .orderBy(asc(adminUsers.id))
          .for("update")
        : [];
      const [target] = await tx.select().from(adminUsers).where(eq(adminUsers.id, id)).for("update").limit(1);
      if (!target) return { error: "User not found", status: 404 as const };

      const nextRole = role === undefined ? target.role : role;
      const nextIsActive = isActive === undefined ? target.isActive : isActive;
      if (target.role === "admin" && target.isActive && (nextRole !== "admin" || !nextIsActive) && activeAdmins.length <= 1) {
        return { error: "At least one active administrator must remain", status: 409 as const };
      }

      await tx.update(adminUsers).set({
        ...(role === undefined ? {} : { role }),
        ...(isActive === undefined ? {} : { isActive }),
        ...(passwordHash === undefined ? {} : { passwordHash }),
        updatedAt: new Date(),
      }).where(eq(adminUsers.id, id));

      if (isActive === false || passwordHash !== undefined) {
        await tx.delete(adminSessions).where(eq(adminSessions.userId, id));
      }

      const [user] = await tx.select({
        id: adminUsers.id,
        email: adminUsers.email,
        role: adminUsers.role,
        isActive: adminUsers.isActive,
        createdAt: adminUsers.createdAt,
        lastLoginAt: adminUsers.lastLoginAt,
      }).from(adminUsers).where(eq(adminUsers.id, id)).limit(1);
      return { user };
    });

    if ("error" in result) return NextResponse.json({ error: result.error }, { status: result.status });
    return NextResponse.json({ user: result.user });
  } catch (error) {
    console.error("Unable to update admin user:", error);
    return NextResponse.json({ error: "Unable to update user" }, { status: 500 });
  }
}
