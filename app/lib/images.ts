/**
 * Every photo on the site is listed here, so swapping in your own is a
 * one-line change. To use a local photo, drop it in /public/images and set
 * the value to "/images/your-photo.jpg".
 *
 * Remote URLs must not include a query string (next/image resizes them).
 */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const IMAGES = {
  hero: unsplash("1488521787991-ed7bbaae773c"),
  community: unsplash("1469571486292-0ba58a3f068b"),
  child: unsplash("1503454537195-1dcabb73ffb9"),
  // Admin login background. Swap the id for any Unsplash photo (no query string).
  login: unsplash("1503454537195-1dcabb73ffb9"),
  school: "/school.jpg",
  protection: "/protection.jpg",
} as const;

export type ImageKey = keyof typeof IMAGES;
