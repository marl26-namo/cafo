const databaseImage = (id: string) => `/api/uploads/${id}`;
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const IMAGES = {
  hero: databaseImage("00000000-0000-4000-8000-000000000001"),
  community: databaseImage("00000000-0000-4000-8000-000000000001"),
  child: databaseImage("00000000-0000-4000-8000-000000000003"),
  login: unsplash("1503454537195-1dcabb73ffb9"),
  school: databaseImage("00000000-0000-4000-8000-000000000001"),
  protection: databaseImage("00000000-0000-4000-8000-000000000002"),
} as const;

export type ImageKey = keyof typeof IMAGES;
