export default function AboutSection() {
  return (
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
              Building hope and supporting vulnerable children since our
              establishment.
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
            Children&apos;s Aid Foundation (CAFO) is a registered charitable
            organisation based in Blantyre, Malawi, established in 2017. We are
            committed to supporting vulnerable children, particularly orphans,
            children living with HIV and children from disadvantaged families.
          </p>
          <p className="mt-5 text-base leading-8 text-gray-600">
            We work closely with parents, guardians, community leaders and local
            schools to identify children who need assistance and support them
            in a caring and respectful manner.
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
  );
}
