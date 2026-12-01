import Image from "next/image";

const navigationLinks = [
  { href: "/about", label: "ABOUT US" },
  { href: "/programs", label: "OUR PROGRAMS" },
  { href: "/work", label: "OUR WORK" },
  { href: "/contact", label: "CONTACT" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-10">
        <a
          href="/"
          className="flex shrink-0 items-center gap-2"
        >
          <Image
            src="/logo.png"
            alt=""
            width={1280}
            height={1229}
            unoptimized
            className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
          />
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-[#171717] sm:text-lg">
              CHILDREN&apos;S <span className="text-[#B83A3A]">AID</span>
            </span>
            <span className="block text-[10px] font-bold tracking-[0.19em] text-[#176B3A] sm:text-xs">
              FOUNDATION
            </span>
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 text-sm font-medium text-gray-600 lg:flex"
        >
          <a href="/" className="transition hover:text-[#176B3A]">HOME</a>
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-[#176B3A]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="/contact"
            className="hidden rounded-full bg-[#176B3A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#12542D] sm:inline-flex sm:px-5"
          >
            SUPPORT US
          </a>
          <details className="mobile-menu relative lg:hidden">
            <summary
              aria-label="Toggle navigation menu"
              className="flex h-11 w-11 cursor-pointer list-none flex-col items-center justify-center gap-1.5 rounded-full border border-gray-200 text-[#176B3A] transition hover:bg-green-50"
            >
              <span className="mobile-menu-bar h-0.5 w-5 rounded-full bg-current" />
              <span className="mobile-menu-bar h-0.5 w-5 rounded-full bg-current" />
              <span className="mobile-menu-bar h-0.5 w-5 rounded-full bg-current" />
            </summary>
            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-full mt-3 flex w-[min(18rem,calc(100vw-2rem))] flex-col rounded-2xl border border-gray-100 bg-white p-3 text-sm font-medium text-gray-700 shadow-xl"
            >
              <a href="/" className="rounded-xl px-4 py-3 transition hover:bg-green-50 hover:text-[#176B3A]">
                HOME
              </a>
              {navigationLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-4 py-3 transition hover:bg-green-50 hover:text-[#176B3A]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/contact"
                className="mt-2 rounded-xl bg-[#176B3A] px-4 py-3 text-center font-semibold text-white transition hover:bg-[#12542D]"
              >
                SUPPORT US
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
