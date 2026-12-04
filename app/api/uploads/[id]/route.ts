import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";
import { siteImages } from "@/app/lib/db/schema";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function GET(_request: Request, context: RouteContext<"/api/uploads/[id]">) {
  const { id } = await context.params;
  if (!uuidPattern.test(id)) return NextResponse.json({ error: "Image not found" }, { status: 404 });
  if (!db) return NextResponse.json({ error: "Image storage is unavailable" }, { status: 503 });

  const [image] = await db.select({
    mimeType: siteImages.mimeType,
    data: siteImages.data,
  }).from(siteImages).where(eq(siteImages.id, id)).limit(1);
  if (!image) return NextResponse.json({ error: "Image not found" }, { status: 404 });

  const body = new ArrayBuffer(image.data.length);
  new Uint8Array(body).set(image.data);
  return new Response(body, {
    headers: {
      "Content-Type": image.mimeType,
      "Content-Length": String(image.data.length),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
