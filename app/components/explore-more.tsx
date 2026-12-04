import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/app/lib/images";
import { PAGES } from "@/app/lib/site";
import { getContent } from "@/app/lib/db/content";
import ButtonLink from "./ui/button-link";
import Container from "./ui/container";

/** Closing "Read more" tiles that link to the other pages. */
export default async function ExploreMore({ current }: { current: string }) {
  const [about, programs, work] = await Promise.all([
    getContent("about"),
    getContent("programs"),
    getContent("work"),
  ]);
  const pageImages: Record<string, string> = {
    "/about": about.image || IMAGES.community,
    "/programs": programs[0]?.image || IMAGES.school,
    "/work": work.image || IMAGES.child,
  };
  const others = PAGES.filter((page) => page.href !== current).slice(0, 2);

  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container>
        <h2 className="text-3xl sm:text-4xl">Keep reading</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {others.map((page) => (
            <article key={page.href}>
              <Link
                href={page.href}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[16/10] overflow-hidden rounded-md bg-line"
              >
                <Image
                  src={pageImages[page.href] || IMAGES[page.image]}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="object-cover"
                />
              </Link>
              <h3 className="mt-6 text-2xl">{page.title}</h3>
              <p className="mt-2 max-w-md text-muted">{page.text}</p>
              <ButtonLink href={page.href} className="mt-6">
                Read more
              </ButtonLink>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
