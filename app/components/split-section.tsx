import Image from "next/image";
import type { ReactNode } from "react";
import { IMAGES, type ImageKey } from "@/app/lib/images";
import ButtonLink from "./ui/button-link";
import Container from "./ui/container";

type Props = {
  id?: string;
  title: string;
  children: ReactNode;
  image: ImageKey | string;
  alt: string;
  imagePosition?: string;
  href?: string;
  cta?: string;
  reverse?: boolean;
  tone?: "white" | "mist";
};

/** Photo on one side, text and a "Read more" button on the other. */
export default function SplitSection({
  id,
  title,
  children,
  image,
  alt,
  imagePosition = "object-center",
  href,
  cta = "Read more",
  reverse = false,
  tone = "white",
}: Props) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-20 sm:py-28 ${tone === "mist" ? "bg-mist" : "bg-white"}`}
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div
            className={`relative aspect-[4/3] overflow-hidden rounded-md bg-mist ${
              reverse ? "lg:order-2" : ""
            }`}
          >
            <Image
              src={image in IMAGES ? IMAGES[image as ImageKey] : image}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              unoptimized
              className={`object-cover ${imagePosition}`}
            />
          </div>
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem]">{title}</h2>
            <div className="mt-6 space-y-5 text-muted">{children}</div>
            {href && (
              <ButtonLink href={href} className="mt-9">
                {cta}
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
