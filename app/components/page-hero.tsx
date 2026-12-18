import Image from "next/image";
import { IMAGES, type ImageKey } from "@/app/lib/images";
import Container from "./ui/container";

type Props = {
  title: string;
  description: string;
  image: ImageKey | string;
  alt: string;
  position?: string;
};

/** The photo banner at the top of every inner page. */
export default function PageHero({
  title,
  description,
  image,
  alt,
  position = "object-center",
}: Props) {
  return (
    <section className="on-dark relative flex min-h-[26rem] items-end overflow-hidden bg-ink text-white sm:min-h-[32rem]">
      <Image
        src={image in IMAGES ? IMAGES[image as ImageKey] : image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        unoptimized
        className={`object-cover ${position}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/40" />
      <Container className="relative pb-12 pt-32 sm:pb-16">
        <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg text-white/90">{description}</p>
      </Container>
    </section>
  );
}
