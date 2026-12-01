
import { Suspense } from "react";
import SiteHeader from "./components/site-header";
import CurrentYear from "./components/current-year";

const programs = [
  {
    number: "01",
    title: "Food & Nutrition",
    description:
      "Providing nutritious food to vulnerable children to support healthy growth and wellbeing.",
    color: "#176B3A",
    icon: "♡",
  },
  {
    number: "02",
    title: "Education Support",
    description:
      "Providing school uniforms, shoes, exercise books, pens and textbooks to children in need.",
    color: "#B83A3A",
    icon: "✎",
  },
  {
    number: "03",
    title: "Health & Protection",
    description:
      "Promoting children's rights, healthcare, protection and safe environments free from abuse and discrimination.",
    color: "#263C35",
    icon: "✚",
  },
];

const objectives = [
  "Providing livelihood support to children living with HIV/AIDS.",
  "Advocating, lobbying and promoting children's rights.",
  "Supporting children born and growing up in prison cells, refugee camps and on the streets of Malawi.",
  "Promoting early childhood education (ECD).",
  "Assisting young mothers to return to school and remain in education.",
  "Empowering poverty-stricken families to support their children's education and care.",
  "Raising awareness about social media dangers, substance and drug abuse, sexual exploitation and child trafficking.",
];

const areas = [
  "Mulanje",
  "Thyolo",
  "Phalombe",
  "Blantyre",
  "Chiradzulu",
  "Zomba",
  "Mwanza",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#171717]">
      
      {/* NAVIGATION */}
      <SiteHeader />

      {/* HERO */}
      <section id="home" className="relative overflow-hidden bg-[#F8F7F3]">
        <div className="mx-auto grid min-h-[570px] max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-20">
          
          <div className="relative z-10 max-w-xl">
            
            <h2 className="text-4xl font-extrabold leading-[1.13] tracking-tight sm:text-6xl lg:text-[65px]">
              Every Child
              <br />
              Deserves a{" "}
              <span className="text-[#176B3A]">Better</span>
              <br />
              <span className="text-[#B83A3A]">Future.</span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-600">
              Together, we can give vulnerable children the opportunity to
              eat well, stay healthy, access education and grow up with
              dignity and love.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#programs"
                className="rounded-full bg-[#176B3A] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-green-900/10 transition hover:-translate-y-1 hover:bg-[#12542D]"
              >
                Explore Our Work →
              </a>
              <a
                href="#about"
                className="rounded-full border border-gray-300 bg-white px-8 py-4 text-sm font-bold transition hover:border-[#176B3A] hover:text-[#176B3A]"
              >
                Learn About Us
              </a>
            </div>

            <div className="mt-12 flex items-center gap-3 border-t border-gray-200 pt-7 sm:gap-5">
              <div>
                <p className="text-2xl font-extrabold text-[#176B3A] sm:text-3xl">2017</p>
                <p className="mt-1 text-xs text-gray-500">Established</p>
              </div>
              <div className="h-10 w-px bg-gray-300" />
              <div>
                <p className="text-2xl font-extrabold sm:text-3xl">Malawi</p>
                <p className="mt-1 text-xs text-gray-500">Our home</p>
              </div>
              <div className="h-10 w-px bg-gray-300" />
              <div>
                <p className="text-2xl font-extrabold text-[#B83A3A] sm:text-3xl">7</p>
                <p className="mt-1 text-xs text-gray-500">Catchment districts</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute -right-5 -top-5 h-44 w-44 rounded-full bg-[#176B3A]/10" />
            <div className="absolute -bottom-5 -left-5 h-48 w-48 rounded-full bg-[#B83A3A]/10" />

            <div className="relative overflow-hidden rounded-[30px] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1100&q=85"
                alt="Children learning and growing together"
                className="h-[440px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-200">
                  Our Commitment
                </p>
                <h3 className="mt-2 text-3xl font-bold">
                  A future filled with hope.
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  Every child matters. Every opportunity counts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAM HIGHLIGHTS */}
      <section id="programs" className="grid md:grid-cols-3">
        {programs.map((program) => (
          <a
            key={program.number}
            href="#objectives"
            style={{ backgroundColor: program.color }}
            className="group px-8 py-12 text-white transition hover:brightness-110 lg:px-12 lg:py-14"
          >
            <span className="text-4xl font-light opacity-80">
              {program.icon}
            </span>
            <p className="mt-7 text-xs font-bold tracking-[0.2em] opacity-60">
              PROGRAM {program.number}
            </p>
            <h3 className="mt-3 text-2xl font-bold">{program.title}</h3>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/80">
              {program.description}
            </p>
            <span className="mt-7 inline-block text-sm font-bold">
              Discover More →
            </span>
          </a>
        ))}
      </section>

      {/* ABOUT / MISSION */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1000&q=85"
              alt="Community members working together"
              className="h-[420px] w-full rounded-3xl object-cover"
            />
            <div className="absolute -bottom-8 -right-5 max-w-[230px] rounded-2xl bg-[#176B3A] p-6 text-white shadow-xl sm:-right-8">
              <p className="text-4xl font-extrabold">2017</p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Building hope and supporting vulnerable children since our establishment.
              </p>
            </div>
          </div>

          <div className="lg:pl-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B83A3A]">
              Who We Are
            </p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Making a difference in the lives of children.
            </h2>
            <p className="mt-7 text-base leading-8 text-gray-600">
              Children's Aid Foundation (CAFO) is a registered charitable
              organisation based in Blantyre, Malawi, established in 2017.
              We are committed to supporting vulnerable children,
              particularly orphans, children living with HIV and children
              from disadvantaged families.
            </p>
            <p className="mt-5 text-base leading-8 text-gray-600">
              We work closely with parents, guardians, community leaders
              and local schools to identify children who need assistance
              and support them in a caring and respectful manner.
            </p>
            <a
              href="#objectives"
              className="mt-8 inline-flex rounded-full bg-[#176B3A] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#12542D]"
            >
              Discover Our Work →
            </a>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="bg-[#F8F7F3] px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B83A3A]">
              Our Mission
            </p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Every child deserves dignity, care and opportunity.
            </h2>
            <p className="mt-7 text-lg leading-9 text-gray-600">
              To give every child an opportunity to eat well, stay healthy,
              access education and grow up with dignity and love.
            </p>
            <div className="mt-9 h-1.5 w-24 rounded-full bg-[#176B3A]" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=85"
                alt="Child enjoying childhood"
                className="h-64 w-full object-cover"
              />
            </div>
            <div className="mt-12 overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=85"
                alt="Children receiving education"
                className="h-64 w-full object-cover"
              />
            </div>
            <div className="col-span-2 rounded-3xl bg-[#176B3A] p-7 text-white">
              <p className="text-sm font-medium uppercase tracking-widest text-green-200">
                Our Belief
              </p>
              <h3 className="mt-3 text-2xl font-bold">
                No child should be left behind.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section id="objectives" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B83A3A]">
            What We Stand For
          </p>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">
            Our Objectives
          </h2>
          <p className="mt-5 leading-8 text-gray-500">
            Our work focuses on creating opportunities, protecting
            children's rights and empowering vulnerable families.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {objectives.map((objective, index) => (
            <div
              key={index}
              className="flex gap-5 rounded-2xl border border-gray-100 bg-white p-6 transition hover:border-green-200 hover:shadow-lg"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-sm font-extrabold text-[#176B3A]">
                {String(index + 1).padStart(2, "0")}
              </div>
              <p className="text-sm leading-7 text-gray-700">
                {objective}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CATCHMENT AREAS */}
      <section className="bg-[#176B3A] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl lg:flex lg:items-center lg:justify-between lg:gap-16">
          <div className="max-w-lg">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-green-200">
              Where We Work
            </p>
            <h2 className="mt-4 text-4xl font-extrabold">
              Supporting communities across Malawi.
            </h2>
            <p className="mt-5 leading-8 text-white/75">
              CAFO promotes inclusion and belonging for vulnerable
              children and young people throughout its catchment areas.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:mt-0 lg:min-w-[500px]">
            {areas.map((area) => (
              <div
                key={area}
                className="rounded-xl border border-white/20 bg-white/10 px-5 py-5 text-center text-sm font-semibold transition hover:bg-white hover:text-[#176B3A]"
              >
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[30px] bg-[#F8F7F3] px-7 py-16 text-center sm:px-16">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B83A3A]">
            Be Part of the Change
          </p>
          <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Together, we can build a brighter future for every child.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-600">
            Your support can help vulnerable children access nutritious
            food, education, healthcare and the protection they deserve.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:"
              className="rounded-full bg-[#176B3A] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#12542D]"
            >
              Contact Our Organisation →
            </a>
            <a
              href="#about"
              className="rounded-full border border-gray-300 px-8 py-4 text-sm font-bold transition hover:border-[#176B3A]"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#171717] px-6 py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-extrabold">
              CHILDREN'S <span className="text-[#B83A3A]">AID</span>
            </h3>
            <p className="mt-1 text-xs font-bold tracking-[0.2em] text-green-400">
              FOUNDATION
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Giving vulnerable children the opportunity to eat well,
              stay healthy, access education and grow up with dignity and love.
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
              <a href="#home" className="hover:text-white">Home</a>
              <a href="#about" className="hover:text-white">About Us</a>
              <a href="#programs" className="hover:text-white">Our Programs</a>
              <a href="#objectives" className="hover:text-white">Our Objectives</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold">Our Location</h4>
            <p className="mt-5 text-sm leading-7 text-gray-400">
              Blantyre, Malawi
              <br />
              Serving Mulanje, Thyolo, Phalombe, Blantyre,
              Chiradzulu, Zomba and Mwanza.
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
    </main>
  );
}
