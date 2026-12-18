import { NextResponse } from "next/server";
import { isAuthenticated } from "@/app/lib/admin-auth";
import { db } from "@/app/lib/db";
import { siteImages } from "@/app/lib/db/schema";

export const runtime = "nodejs";

const maxImageSize = 4 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

function matchesImageType(data: Buffer, mimeType: string) {
  if (mimeType === "image/jpeg") return data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
  if (mimeType === "image/png") return data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (mimeType === "image/gif") return data.subarray(0, 6).toString("ascii").match(/^GIF8[79]a$/) !== null;
  if (mimeType === "image/webp") {
    return data.subarray(0, 4).toString("ascii") === "RIFF"
      && data.subarray(8, 12).toString("ascii") === "WEBP";
  }
  return false;
}

export async function POST(request: Request) {
  if (!await isAuthenticated()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db) return NextResponse.json({ error: "Image storage is unavailable until the database is configured" }, { status: 503 });

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Choose an image to upload" }, { status: 400 });
  }
  const file = formData.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose an image to upload" }, { status: 400 });
  if (file.size === 0 || file.size > maxImageSize) {
    return NextResponse.json({ error: "Choose an image smaller than 4 MB" }, { status: 400 });
  }
  if (!allowedTypes.has(file.type)) {
    return NextResponse.json({ error: "Only JPG, PNG, WEBP and GIF images are supported" }, { status: 400 });
  }

  const imageData = Buffer.from(await file.arrayBuffer());
  if (!matchesImageType(imageData, file.type)) {
    return NextResponse.json({ error: "The selected file does not match its image type" }, { status: 400 });
  }

  try {
    const [image] = await db.insert(siteImages).values({ mimeType: file.type, data: imageData }).returning({ id: siteImages.id });
    return NextResponse.json({ url: `/api/uploads/${image.id}` });
  } catch (error) {
    console.error("Unable to store uploaded image in the database:", error);
    return NextResponse.json({ error: "Unable to store this image. Please try again." }, { status: 500 });
  }
}
