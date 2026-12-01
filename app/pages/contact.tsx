import PageFrame from "./page-frame";

export default function ContactPage() {
  return (
    <PageFrame
      kicker="Get Involved"
      title="Help build a brighter future for every child."
      description="Your support can help vulnerable children access nutritious food, education, healthcare and the protection they deserve."
    >
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 lg:px-10">
        <div className="rounded-3xl bg-[#176B3A] p-7 text-white sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-green-200">
            Our Location
          </p>
          <h2 className="mt-4 text-3xl font-extrabold">Blantyre, Malawi</h2>
          <p className="mt-5 max-w-lg leading-8 text-white/80">
            Children&apos;s Aid Foundation works with communities in Mulanje, Thyolo, Phalombe, Blantyre, Chiradzulu, Zomba and Mwanza.
          </p>
        </div>
        <div className="rounded-3xl border border-gray-100 bg-[#F8F7F3] p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B83A3A]">
            Ways to Help
          </p>
          <h2 className="mt-4 text-3xl font-extrabold">Stand with children.</h2>
          <p className="mt-5 leading-8 text-gray-600">
            Learn about our programs and the work happening across our catchment districts. Together, we can support children&apos;s education, wellbeing and protection.
          </p>
          <a
            href="/work"
            className="mt-8 inline-flex rounded-full bg-[#176B3A] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#12542D]"
          >
            See Our Work →
          </a>
        </div>
      </section>
    </PageFrame>
  );
}
