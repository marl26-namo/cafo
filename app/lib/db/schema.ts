import { sql } from "drizzle-orm";
import { boolean, check, customType, index, jsonb, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";

const binaryData = customType<{ data: Buffer; driverData: Buffer }>({
  dataType: () => "bytea",
});

export const siteContent = pgTable("site_content", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type AdminRole = "admin" | "editor";

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").$type<AdminRole>().notNull().default("editor"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
}, (table) => [
  uniqueIndex("admin_users_email_lower_unique").on(sql`lower(${table.email})`),
  check("admin_users_role_check", sql`${table.role} in ('admin', 'editor')`),
]);

export const adminSessions = pgTable("admin_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => adminUsers.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  uniqueIndex("admin_sessions_token_hash_unique").on(table.tokenHash),
  index("admin_sessions_user_id_idx").on(table.userId),
  index("admin_sessions_expires_at_idx").on(table.expiresAt),
]);

export const siteImages = pgTable("site_images", {
  id: uuid("id").defaultRandom().primaryKey(),
  mimeType: text("mime_type").notNull(),
  data: binaryData("data").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  check("site_images_mime_type_check", sql`${table.mimeType} in ('image/jpeg', 'image/png', 'image/webp', 'image/gif')`),
  index("site_images_created_at_idx").on(table.createdAt),
]);
