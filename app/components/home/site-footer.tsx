import Link from "next/link";
import { Suspense } from "react";
import { getContent } from "@/app/lib/db/content";
import { getSocialLinks } from "@/app/lib/db/settings";
import { socialUrl } from "@/app/lib/social";
import { NAV, SITE } from "@/app/lib/site";
import CurrentYear from "../current-year";
import LogoMark from "../logo-mark";
import Container from "../ui/container";

const socials = [
  {
    key: "facebook" as const,
    label: "Facebook",
    icon: (
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.7V10H6.7v3h2.9v8h3.9z" />
    ),
  },
  {
    key: "instagram" as const,
    label: "Instagram",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.8" r="1" />
      </>
    ),
  },
  {
    key: "youtube" as const,
    label: "YouTube",
    icon: (
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    ),
  },
  {
    key: "linkedin" as const,
    label: "LinkedIn",
    icon: (
      <path d="M6.5 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5 10h3v9H5v-9Zm5 0h2.9v1.2h.1c.4-.7 1.4-1.5 2.9-1.5 3.1 0 3.7 2 3.7 4.5V19h-3v-4.3c0-1 0-2.3-1.5-2.3s-1.8 1.1-1.8 2.2V19h-3v-9Z" />
    ),
  },
];

export default async function SiteFooter() {
  const [work, programs, socialLinks] = await Promise.all([
    getContent("work"),
    getContent("programs"),
    getSocialLinks(),
  ]);
  const visibleSocials = socials
    .map(item => ({ ...item, href: socialUrl(item.key, socialLinks[item.key]) }))
    .filter(item => item.href);
  return (
    <footer className="on-dark bg-brand-deep text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <LogoMark className="h-14 w-14" />
            <span className="text-lg font-semibold leading-tight">
              Children’s Aid
              <br />
              Foundation
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-[15px] text-white/75">
            Giving vulnerable children the opportunity to eat well, stay
            healthy, access education and grow up with dignity and love.
          </p>
          {visibleSocials.length > 0 && (
            <ul aria-label="Social media" className="mt-6 flex gap-3">
              {visibleSocials.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-white hover:bg-white/10"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                      {item.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <h2 className="text-base">Explore</h2>
          <ul className="mt-5 space-y-3 text-[15px] text-white/75">
            {NAV.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-base">Programs</h2>
          <ul className="mt-5 space-y-3 text-[15px] text-white/75">
            {programs.map((program) => (
              <li key={program.slug}>
                <Link href={`/programs#${program.slug}`} className="hover:text-white">
                  {program.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-base">Visit us</h2>
          <p className="mt-5 text-[15px] text-white/75">
            {SITE.location}
            <br />
            Serving {work.districts.join(", ")}.
          </p>
        </div>
      </Container>

      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-2 py-6 text-sm text-white/65 sm:flex-row sm:justify-between">
          <p>
            ©{" "}
            <Suspense fallback={null}>
              <CurrentYear />
            </Suspense>{" "}
            {SITE.name} ({SITE.short}).
          </p>
          <p>Every child matters.</p>
        </Container>
      </div>
    </footer>
  );
}
