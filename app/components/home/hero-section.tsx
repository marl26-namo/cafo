export default function HeroSection() {
  return (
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
            Together, we can give vulnerable children the opportunity to eat
            well, stay healthy, access education and grow up with dignity and
            love.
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
              <p className="text-2xl font-extrabold text-[#176B3A] sm:text-3xl">
                2017
              </p>
              <p className="mt-1 text-xs text-gray-500">Established</p>
            </div>
            <div className="h-10 w-px bg-gray-300" />
            <div>
              <p className="text-2xl font-extrabold sm:text-3xl">Malawi</p>
              <p className="mt-1 text-xs text-gray-500">Our home</p>
            </div>
            <div className="h-10 w-px bg-gray-300" />
            <div>
              <p className="text-2xl font-extrabold text-[#B83A3A] sm:text-3xl">
                7
              </p>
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
  );
}
