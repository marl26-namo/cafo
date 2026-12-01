"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/app/lib/site";
import LogoMark from "./logo-mark";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        solid
          ? "border-b border-line bg-white text-ink"
          : "on-dark border-b border-transparent bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          aria-label="Children's Aid Foundation home"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <LogoMark />
          <span className="text-[15px] font-extrabold leading-tight tracking-tight">
            <span>
              CHILDREN&apos;S <span className="text-accent">AID</span>
            </span>
            <span className="block text-[10px] font-bold tracking-[0.19em] text-brand">
              FOUNDATION
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className="nav-link text-[15px] font-medium"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors ${
              solid
                ? "bg-brand text-white hover:bg-brand-deep"
                : "bg-white text-ink hover:bg-mist"
            }`}
          >
            Support us
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full lg:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-current transition-transform duration-200 ${
              open ? "translate-y-1 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-current transition-transform duration-200 ${
              open ? "-translate-y-1 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-white px-5 pb-8 pt-4 text-ink sm:px-8 lg:hidden"
        >
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`block border-b border-line py-4 text-xl font-medium ${
                isActive(link.href) ? "text-brand" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-6 block rounded-full bg-brand px-6 py-3.5 text-center font-semibold text-white"
          >
            Support us
          </Link>
        </nav>
      )}
    </header>
  );
}
