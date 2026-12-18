import ButtonLink from "../components/ui/button-link";
import ContactForm from "../components/contact-form";
import Container from "../components/ui/container";
import { getContent } from "../lib/db/content";
import PageFrame from "./page-frame";

export default async function ContactPage() {
  const contact = await getContent("contact");
  const work = await getContent("work");
  return (
    <PageFrame
      title={contact.title}
      description={contact.description}
      image={contact.image}
      imageAlt="Children smiling together"
      imagePosition="object-[50%_30%]"
    >
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
            <div className="max-w-md">
              <h2 className="text-3xl sm:text-4xl">Get in touch</h2>
              <p className="mt-5 text-muted">
                Tell us how you would like to help, or ask us about our work.
              </p>
              <dl className="mt-10 divide-y divide-line border-y border-line">
                <div className="py-5">
                  <dt className="text-sm text-muted">Based in</dt>
                  <dd className="mt-1 font-semibold">{contact.address}</dd>
                </div>
                <div className="py-5">
                  <dt className="text-sm text-muted">Email</dt>
                  <dd className="mt-1 font-semibold">
                    <a href={`mailto:${contact.email}`} className="hover:text-brand">
                      {contact.email}
                    </a>
                  </dd>
                </div>
                {contact.phone && (
                  <div className="py-5">
                    <dt className="text-sm text-muted">Phone</dt>
                    <dd className="mt-1 font-semibold"><a href={`tel:${contact.phone}`} className="hover:text-brand">{contact.phone}</a></dd>
                  </div>
                )}
                <div className="py-5">
                  <dt className="text-sm text-muted">Districts we serve</dt>
                  <dd className="mt-1 font-semibold">{work.districts.join(", ")}</dd>
                </div>
              </dl>
            </div>
            <div className="max-w-xl">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-4xl">See where your support goes</h2>
              <p className="mt-5 text-muted">
                Learn about our programs and the work happening across our
                districts.
              </p>
            </div>
            <ButtonLink href="/work">Our work</ButtonLink>
          </div>
        </Container>
      </section>
    </PageFrame>
  );
}
