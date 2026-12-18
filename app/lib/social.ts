export const SOCIAL_PLATFORMS = [
  { key: "facebook", label: "Facebook", placeholder: "https://facebook.com/your-page or @yourpage" },
  { key: "instagram", label: "Instagram", placeholder: "https://instagram.com/your-page or @yourpage" },
  { key: "youtube", label: "YouTube", placeholder: "https://youtube.com/@yourchannel or @yourchannel" },
  { key: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/company/your-page or your-page" },
] as const;

export type SocialKey = (typeof SOCIAL_PLATFORMS)[number]["key"];
export type SocialLinks = Record<SocialKey, string>;

export const EMPTY_SOCIAL_LINKS: SocialLinks = {
  facebook: "",
  instagram: "",
  youtube: "",
  linkedin: "",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asLink(value: string): URL | null {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withProtocol);
    return (url.protocol === "http:" || url.protocol === "https:") && url.hostname.includes(".") ? url : null;
  } catch {
    return null;
  }
}

/** Accept a full http(s) link or a plain handle such as @cafo. */
export function isValidSocialValue(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.length > 500 || /\s/.test(trimmed)) return false;

  if (/^https?:\/\//i.test(trimmed) || /^(www\.)?[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+\/?/i.test(trimmed)) {
    return asLink(trimmed) !== null;
  }

  const handle = trimmed.replace(/^@+/, "").replace(/^\/+|\/+$/g, "");
  return /^[A-Za-z0-9][A-Za-z0-9._/-]{0,149}$/.test(handle) && !handle.includes("..");
}

export function normalizeSocialLinks(value: unknown): SocialLinks {
  const record = isRecord(value) ? value : {};
  const links = { ...EMPTY_SOCIAL_LINKS };
  for (const { key } of SOCIAL_PLATFORMS) {
    const raw = record[key];
    if (typeof raw === "string" && isValidSocialValue(raw)) links[key] = raw.trim();
  }
  return links;
}

/** Turn a saved handle or full link into the link used by the footer icon. */
export function socialUrl(key: SocialKey, value: string): string {
  const trimmed = value.trim();
  if (!trimmed || !isValidSocialValue(trimmed)) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^(www\.)?[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+\/?/i.test(trimmed)) return `https://${trimmed}`;

  const handle = trimmed.replace(/^@+/, "").replace(/^\/+|\/+$/g, "");
  switch (key) {
    case "facebook":
      return `https://www.facebook.com/${handle}`;
    case "instagram":
      return `https://www.instagram.com/${handle}`;
    case "youtube":
      return /^(channel|c|user)\//i.test(handle)
        ? `https://www.youtube.com/${handle}`
        : `https://www.youtube.com/@${handle}`;
    case "linkedin":
      return /^(in|company|school)\//i.test(handle)
        ? `https://www.linkedin.com/${handle}`
        : `https://www.linkedin.com/company/${handle}`;
  }
}
