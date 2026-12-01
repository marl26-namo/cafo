import { Suspense, type ReactNode } from "react";
import SiteHeader from "../components/site-header";
import CurrentYear from "../components/current-year";

type PageFrameProps = {
  kicker: string;
  title: string;
  description: string;
  children: ReactNode;
};

export default function PageFrame({
  kicker,
  title,
  description,
  children,
}: PageFrameProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717]">
      <SiteHeader />
      <main className="flex-1">
        <section className="bg-[#F8F7F3] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B83A3A]">
              {kicker}
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              {description}
            </p>
          </div>
        </section>
        {children}
      </main>
      <footer className="bg-[#171717] px-4 py-8 text-white sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            ©{" "}
            <Suspense fallback={null}>
              <CurrentYear />
            </Suspense>{" "}
            Children&apos;s Aid Foundation (CAFO).
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-gray-300">
            <a href="/" className="hover:text-white">Home</a>
            <a href="/about" className="hover:text-white">About Us</a>
            <a href="/programs" className="hover:text-white">Our Programs</a>
            <a href="/work" className="hover:text-white">Our Work</a>
            <a href="/contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
