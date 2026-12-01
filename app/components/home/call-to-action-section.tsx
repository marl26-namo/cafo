import { IMAGES } from "@/app/lib/images";
import ButtonLink from "../ui/button-link";
import Container from "../ui/container";

export default function CallToActionSection() {
  return (
    <section
      id="contact"
      className="on-dark relative bg-ink bg-cover bg-center py-28 text-white sm:py-36 md:bg-fixed"
      style={{
        backgroundImage: `url(${IMAGES.community}?auto=format&fit=crop&w=2000&q=70)`,
      }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <Container className="relative text-center">
        <h2 className="mx-auto max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
          Together, we can build a brighter future for every child.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/90">
          Your support helps vulnerable children get nutritious food,
          education, healthcare and the protection they deserve.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact" variant="light">
            Get involved
          </ButtonLink>
          <ButtonLink href="/about" variant="ghost-light" arrow={false}>
            About us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
