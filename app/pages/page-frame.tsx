import type { ReactNode } from "react";
import PageHero from "../components/page-hero";
import SiteFooter from "../components/home/site-footer";
import SiteHeader from "../components/site-header";
import type { ImageKey } from "../lib/images";

type PageFrameProps = {
  title: string;
  description: string;
  image: ImageKey | string;
  imageAlt: string;
  imagePosition?: string;
  children: ReactNode;
};

export default function PageFrame({
  title,
  description,
  image,
  imageAlt,
  imagePosition,
  children,
}: PageFrameProps) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          title={title}
          description={description}
          image={image}
          alt={imageAlt}
          position={imagePosition}
        />
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
