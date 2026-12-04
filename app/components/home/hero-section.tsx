import { getContent } from "@/app/lib/db/content";
import HeroCarousel from "./hero-carousel";

export default async function HeroSection() {
  const hero = await getContent("hero");
  return <HeroCarousel slides={hero.slides} />;
}
