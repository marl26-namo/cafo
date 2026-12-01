export default function CallToActionSection() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[30px] bg-[#F8F7F3] px-7 py-16 text-center sm:px-16">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B83A3A]">
          Be Part of the Change
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
          Together, we can build a brighter future for every child.
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-600">
          Your support can help vulnerable children access nutritious food,
          education, healthcare and the protection they deserve.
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
  );
}
