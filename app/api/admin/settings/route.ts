import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/app/lib/admin-auth";
import { db } from "@/app/lib/db";
import { getAdminSmtpSettings, getSocialLinks, saveSmtpSettings, saveSocialLinks } from "@/app/lib/db/settings";
import { isValidSocialValue, SOCIAL_PLATFORMS } from "@/app/lib/social";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const hostPattern = /^[A-Za-z0-9.-]+$/;

async function getManagingAdmin() {
  const admin = await getCurrentAdmin();
  return admin?.role === "admin" ? admin : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function GET() {
  if (!await getManagingAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  if (!db) return NextResponse.json({ error: "Database is unavailable" }, { status: 503 });
  try {
    const [smtp, social] = await Promise.all([getAdminSmtpSettings(), getSocialLinks()]);
    return NextResponse.json({ smtp, social });
  } catch (error) {
    console.error("Unable to load settings:", error);
    return NextResponse.json({ error: "Unable to load settings" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!await getManagingAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  if (!db) return NextResponse.json({ error: "Database is unavailable" }, { status: 503 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (!isRecord(body)) {
    return NextResponse.json({ error: "Invalid settings" }, { status: 400 });
  }
  const hasSmtp = body.smtp !== undefined;
  const hasSocial = body.social !== undefined;
  if ((!hasSmtp && !hasSocial) || (hasSmtp && !isRecord(body.smtp)) || (hasSocial && !isRecord(body.social))) {
    return NextResponse.json({ error: "Invalid settings" }, { status: 400 });
  }

  const smtp = hasSmtp ? body.smtp as Record<string, unknown> : null;
  const social = hasSocial ? body.social as Record<string, unknown> : null;
  const host = typeof smtp?.host === "string" ? smtp.host.trim() : "";
  const port = typeof smtp?.port === "number" ? smtp.port : Number(smtp?.port);
  const username = typeof smtp?.username === "string" ? smtp.username.trim() : "";
  const password = typeof smtp?.password === "string" ? smtp.password : "";
  const recipient = typeof smtp?.recipient === "string" ? smtp.recipient.trim() : "";

  if (smtp) {
    if (!host || host.length > 253 || !hostPattern.test(host)) {
      return NextResponse.json({ error: "Enter a valid mail server, for example smtp.gmail.com." }, { status: 400 });
    }
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      return NextResponse.json({ error: "Enter a mail server port between 1 and 65535." }, { status: 400 });
    }
    if (!username || username.length > 254) {
      return NextResponse.json({ error: "Enter the SMTP username or email address." }, { status: 400 });
    }
    if (password.length > 512) {
      return NextResponse.json({ error: "The SMTP password is too long." }, { status: 400 });
    }
    if (!recipient || recipient.length > 254 || !emailPattern.test(recipient)) {
      return NextResponse.json({ error: "Enter a valid email address to receive contact messages." }, { status: 400 });
    }
  }

  if (social) {
    for (const { key, label } of SOCIAL_PLATFORMS) {
      const value = social[key];
      if (value !== undefined && (typeof value !== "string" || !isValidSocialValue(value))) {
        return NextResponse.json({ error: `Enter a valid ${label} link or handle, or leave it empty.` }, { status: 400 });
      }
    }
  }

  try {
    const result: { ok: true; smtp?: Awaited<ReturnType<typeof saveSmtpSettings>>; social?: Awaited<ReturnType<typeof saveSocialLinks>> } = { ok: true };
    if (smtp) {
      const current = await getAdminSmtpSettings();
      if (!current.hasPassword && !password.trim()) {
        return NextResponse.json({ error: "Enter the SMTP password or app password." }, { status: 400 });
      }
      result.smtp = await saveSmtpSettings({ host, port, username, password, recipient });
    }
    if (social) result.social = await saveSocialLinks(social);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Unable to save settings:", error);
    return NextResponse.json({ error: "Unable to save settings" }, { status: 500 });
  }
}
