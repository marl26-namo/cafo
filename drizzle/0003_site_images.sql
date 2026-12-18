CREATE TABLE IF NOT EXISTS "site_images" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "mime_type" text NOT NULL,
  "data" bytea NOT NULL,
  "created_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "site_images_mime_type_check" CHECK ("mime_type" IN ('image/jpeg', 'image/png', 'image/webp', 'image/gif'))
);

CREATE INDEX IF NOT EXISTS "site_images_created_at_idx"
  ON "site_images" ("created_at");
