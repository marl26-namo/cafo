import { eq } from "drizzle-orm";
import { db } from "./index";
import { siteContent } from "./schema";

export type HeroSlide = {
  id: string;
  title: string;
  description: string;
  image: string;
  primaryLabel: string;
  secondaryLabel: string;
};

export type HeroContent = { slides: HeroSlide[] };

export const DEFAULT_CONTENT = {
  hero: { slides: [{
    id: "welcome",
    title: "Every child deserves a better future.",
    description: "In Malawi, we help vulnerable children eat well, stay healthy, go to school and grow up with dignity and love.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c",
    primaryLabel: "Our work",
    secondaryLabel: "Support us",
  }] } satisfies HeroContent,
  about: { title: "Making a difference in the lives of children", paragraphs: ["Children’s Aid Foundation (CAFO) is a registered charitable organisation based in Blantyre, Malawi. We support vulnerable children, particularly orphans, children living with HIV and children from disadvantaged families.", "We work closely with parents, guardians, community leaders and local schools to find the children who need help, and we support them in a caring and respectful way."], image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b" },
  mission: { text: "Our mission is to give every child the opportunity to eat well, stay healthy, access education and grow up with dignity and love." },
  programs: [
    { slug: "food-nutrition", title: "Food and nutrition", summary: "We provide nutritious food to vulnerable children to support healthy growth and wellbeing.", details: ["Nutritious food for children in need", "Support for healthy growth", "Better wellbeing at home and at school"], image: "/school.jpg" },
    { slug: "education-support", title: "Education support", summary: "We give children what they need to stay in school, from uniforms to textbooks.", details: ["School uniforms and shoes", "Exercise books and pens", "Textbooks"], image: "/school.jpg" },
    { slug: "health-protection", title: "Health and protection", summary: "We promote children’s rights, healthcare and safe environments free from abuse and discrimination.", details: ["Promoting children’s rights", "Access to healthcare", "Safe environments, free from abuse and discrimination"], image: "/protection.jpg" }
  ],
  work: { image: "/school.jpg", title: "What we work on", description: "We create opportunities, protect children’s rights and empower vulnerable families.", objectives: ["Providing livelihood support to children living with HIV/AIDS.", "Advocating, lobbying and promoting children’s rights.", "Supporting children born and growing up in prison cells, refugee camps and on the streets of Malawi.", "Promoting early childhood education (ECD).", "Assisting young mothers to return to school and remain in education.", "Empowering poverty-stricken families to support their children’s education and care.", "Raising awareness about social media dangers, substance and drug abuse, sexual exploitation and child trafficking."], districts: ["Mulanje", "Thyolo", "Phalombe", "Blantyre", "Chiradzulu", "Zomba", "Mwanza"] },
  contact: { image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b", title: "Help build a brighter future for every child", description: "Your support helps vulnerable children get nutritious food, education, healthcare and the protection they deserve.", email: "info@cafo.example", phone: "", address: "Blantyre, Malawi" },
  news: [] as { id: string; title: string; summary: string; image: string; date: string; published: boolean }[]
};

export type ContentKey = keyof typeof DEFAULT_CONTENT;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function normalizeHeroContent(value: unknown): HeroContent {
  if (!isRecord(value)) return DEFAULT_CONTENT.hero;
  if (Array.isArray(value.slides)) {
    const slides = value.slides.filter(isRecord).map((slide, index) => ({
      id: typeof slide.id === "string" && slide.id ? slide.id : `hero-${index + 1}`,
      title: typeof slide.title === "string" ? slide.title : "",
      description: typeof slide.description === "string" ? slide.description : "",
      image: typeof slide.image === "string" ? slide.image : "",
      primaryLabel: typeof slide.primaryLabel === "string" ? slide.primaryLabel : "Our work",
      secondaryLabel: typeof slide.secondaryLabel === "string" ? slide.secondaryLabel : "Support us",
    }));
    return slides.length ? { slides } : DEFAULT_CONTENT.hero;
  }

  if (typeof value.title === "string" || typeof value.description === "string") {
    const fallback = DEFAULT_CONTENT.hero.slides[0];
    return {
      slides: [{
        id: "welcome",
        title: typeof value.title === "string" ? value.title : fallback.title,
        description: typeof value.description === "string" ? value.description : fallback.description,
        image: typeof value.image === "string" ? value.image : fallback.image,
        primaryLabel: typeof value.primaryLabel === "string" ? value.primaryLabel : fallback.primaryLabel,
        secondaryLabel: typeof value.secondaryLabel === "string" ? value.secondaryLabel : fallback.secondaryLabel,
      }],
    };
  }

  return DEFAULT_CONTENT.hero;
}

export function isHeroContent(value: unknown): value is HeroContent {
  return isRecord(value)
    && Array.isArray(value.slides)
    && value.slides.length > 0
    && new Set(value.slides.filter(isRecord).map(slide => slide.id).filter((id): id is string => typeof id === "string")).size === value.slides.length
    && value.slides.every(slide => isRecord(slide)
      && typeof slide.id === "string"
      && typeof slide.title === "string" && slide.title.trim().length > 0
      && typeof slide.description === "string" && slide.description.trim().length > 0
      && typeof slide.image === "string" && slide.image.trim().length > 0
      && typeof slide.primaryLabel === "string" && slide.primaryLabel.trim().length > 0
      && typeof slide.secondaryLabel === "string" && slide.secondaryLabel.trim().length > 0);
}

export async function getContent<K extends ContentKey>(key: K): Promise<(typeof DEFAULT_CONTENT)[K]> {
  if (!db) return DEFAULT_CONTENT[key];
  try {
    const rows = await db.select().from(siteContent).where(eq(siteContent.key, key)).limit(1);
    const value = rows[0]?.value;
    if (value === undefined || value === null) return DEFAULT_CONTENT[key];
    if (key === "hero") return normalizeHeroContent(value) as (typeof DEFAULT_CONTENT)[K];
    return value as (typeof DEFAULT_CONTENT)[K];
  } catch (error) {
    console.error("Unable to read site content:", error);
    return DEFAULT_CONTENT[key];
  }
}
export async function saveContent(key: ContentKey, value: unknown) {
  if (!db) throw new Error("Database is not connected. Add DATABASE_URL to your environment.");
  await db.insert(siteContent).values({ key, value }).onConflictDoUpdate({ target: siteContent.key, set: { value, updatedAt: new Date() } });
}
