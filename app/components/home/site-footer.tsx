import { Suspense } from "react";
import CurrentYear from "../current-year";

export default function SiteFooter() {
  return (
    <footer className="bg-[#171717] px-6 py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-extrabold">
            CHILDREN&apos;S <span className="text-[#B83A3A]">AID</span>
          </h3>
          <p className="mt-1 text-xs font-bold tracking-[0.2em] text-green-400">
            FOUNDATION
          </p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
            Giving vulnerable children the opportunity to eat well, stay
            healthy, access education and grow up with dignity and love.
          </p>
          <div className="mt-6">
            <h4 className="text-sm font-bold">Follow Us</h4>
            <ul
              aria-label="Social media"
              className="mt-3 flex items-center gap-3"
            >
              <li>
                <span
                  aria-label="Facebook"
                  role="img"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-300"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="currentColor"
                  >
                    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.7V10H6.7v3h2.9v8h3.9z" />
                  </svg>
                </span>
              </li>
              <li>
                <span
                  aria-label="Instagram"
                  role="img"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-300"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle
                      cx="17.5"
                      cy="6.8"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
              </li>
              <li>
                <span
                  aria-label="YouTube"
                  role="img"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-300"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="currentColor"
                  >
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <h4 className="font-bold">Quick Links</h4>
          <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
            <a href="#home" className="hover:text-white">
              Home
            </a>
            <a href="#about" className="hover:text-white">
              About Us
            </a>
            <a href="#programs" className="hover:text-white">
              Our Programs
            </a>
            <a href="#objectives" className="hover:text-white">
              Our Objectives
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold">Our Location</h4>
          <p className="mt-5 text-sm leading-7 text-gray-400">
            Blantyre, Malawi
            <br />
            Serving Mulanje, Thyolo, Phalombe, Blantyre, Chiradzulu, Zomba and
            Mwanza.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-gray-500 sm:flex sm:justify-between">
        <p>
          ©
          <Suspense fallback={null}>
            <CurrentYear />
          </Suspense>{" "}
          Children&apos;s Aid Foundation (CAFO).
        </p>
        <p className="mt-3 sm:mt-0">Every Child Matters.</p>
      </div>
    </footer>
  );
}
