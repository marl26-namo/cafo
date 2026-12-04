import { NextResponse } from "next/server";
import { isAuthenticated } from "@/app/lib/admin-auth";
import { DEFAULT_CONTENT, getContent, isHeroContent, saveContent, type ContentKey } from "@/app/lib/db/content";
export const runtime = "nodejs";

const databaseImagePattern = /^\/api\/uploads\/[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function hasOnlyDatabaseImages(value: unknown): boolean {
  if (Array.isArray(value)) return value.every(hasOnlyDatabaseImages);
  if (!value || typeof value !== "object") return true;
  return Object.entries(value).every(([key, child]) => {
    if (key === "image") return typeof child === "string" && (!child || databaseImagePattern.test(child));
    return hasOnlyDatabaseImages(child);
  });
}

export async function GET() {
  if (!await isAuthenticated()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const keys = Object.keys(DEFAULT_CONTENT) as ContentKey[];
  const entries = await Promise.all(keys.map(async key => [key, await getContent(key)] as const));
  return NextResponse.json(Object.fromEntries(entries));
}
export async function PUT(request: Request) {
  if (!await isAuthenticated()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid content update" }, { status: 400 });
  }
  const { key, value } = body as { key?: unknown; value?: unknown };
  if (typeof key !== "string" || !(key in DEFAULT_CONTENT)) {
    return NextResponse.json({ error: "Unknown content section" }, { status: 400 });
  }
  const contentKey = key as ContentKey;
  if (contentKey === "hero" && !isHeroContent(value)) {
    return NextResponse.json({ error: "Add at least one complete welcome slide before saving." }, { status: 400 });
  }
  if (!hasOnlyDatabaseImages(value)) {
    return NextResponse.json({ error: "Upload each image before saving so it can be stored in the website database." }, { status: 400 });
  }
  try { await saveContent(contentKey, value); return NextResponse.json({ ok: true }); }
  catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Save failed" }, { status: 500 }); }
}
