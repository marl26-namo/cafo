import { eq } from "drizzle-orm";
import { db } from "./index";
import { siteContent } from "./schema";
import { EMPTY_SOCIAL_LINKS, normalizeSocialLinks, type SocialLinks } from "../social";

const SMTP_SETTINGS_KEY = "settings.smtp";
const SOCIAL_SETTINGS_KEY = "settings.social";

export const DEFAULT_SMTP_HOST = "smtp.gmail.com";
export const DEFAULT_SMTP_PORT = 465;

export type SmtpSettings = {
  host: string;
  port: number;
  username: string;
  password: string;
  recipient: string;
};

export type AdminSmtpSettings = Omit<SmtpSettings, "password"> & { hasPassword: boolean };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeSmtp(value: unknown): SmtpSettings {
  const record = isRecord(value) ? value : {};
  const rawPort = typeof record.port === "number" ? record.port : Number(record.port);
  return {
    host: typeof record.host === "string" && record.host.trim() ? record.host.trim() : DEFAULT_SMTP_HOST,
    port: Number.isInteger(rawPort) && rawPort >= 1 && rawPort <= 65535 ? rawPort : DEFAULT_SMTP_PORT,
    username: typeof record.username === "string" ? record.username.trim() : "",
    password: typeof record.password === "string" ? record.password : "",
    recipient: typeof record.recipient === "string" ? record.recipient.trim() : "",
  };
}

async function readStoredValue(key: string): Promise<unknown> {
  if (!db) return undefined;
  const rows = await db.select().from(siteContent).where(eq(siteContent.key, key)).limit(1);
  return rows[0]?.value;
}

async function writeStoredValue(key: string, value: unknown) {
  if (!db) throw new Error("Database is not connected. Add DATABASE_URL to your environment.");
  await db.insert(siteContent).values({ key, value }).onConflictDoUpdate({
    target: siteContent.key,
    set: { value, updatedAt: new Date() },
  });
}

/** Complete SMTP settings for sending contact messages, or null when not ready. */
export async function getSmtpSettings(): Promise<SmtpSettings | null> {
  try {
    const settings = normalizeSmtp(await readStoredValue(SMTP_SETTINGS_KEY));
    if (!settings.host || !settings.username || !settings.password || !settings.recipient) return null;
    return settings;
  } catch (error) {
    console.error("Unable to read SMTP settings:", error);
    return null;
  }
}

/** SMTP settings safe to send to the dashboard. The saved password is never returned. */
export async function getAdminSmtpSettings(): Promise<AdminSmtpSettings> {
  const settings = normalizeSmtp(await readStoredValue(SMTP_SETTINGS_KEY));
  const { password, ...visible } = settings;
  return { ...visible, hasPassword: password.length > 0 };
}

export async function saveSmtpSettings(input: {
  host: string;
  port: number;
  username: string;
  password: string;
  recipient: string;
}): Promise<AdminSmtpSettings> {
  const existing = normalizeSmtp(await readStoredValue(SMTP_SETTINGS_KEY));
  const next: SmtpSettings = {
    host: input.host.trim(),
    port: input.port,
    username: input.username.trim(),
    password: input.password.trim() ? input.password : existing.password,
    recipient: input.recipient.trim(),
  };
  await writeStoredValue(SMTP_SETTINGS_KEY, next);
  const { password, ...visible } = next;
  return { ...visible, hasPassword: password.length > 0 };
}

export async function getSocialLinks(): Promise<SocialLinks> {
  try {
    return normalizeSocialLinks(await readStoredValue(SOCIAL_SETTINGS_KEY));
  } catch (error) {
    console.error("Unable to read social links:", error);
    return { ...EMPTY_SOCIAL_LINKS };
  }
}

export async function saveSocialLinks(value: unknown): Promise<SocialLinks> {
  const links = normalizeSocialLinks(value);
  await writeStoredValue(SOCIAL_SETTINGS_KEY, links);
  return links;
}
