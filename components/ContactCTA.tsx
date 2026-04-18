import { site } from "@/lib/content";
import { ButtonLink } from "./ButtonLink";
import { Container } from "./Container";

export function ContactCTA() {
  return (
    <section className="bg-mage-graphite py-16 text-white">
      <Container className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="mb-3 text-sm font-bold uppercase text-lime-300">Contact CTA</p>
          <h2 className="text-3xl font-bold leading-tight">
            Discuss contracting, construction, and engineering requirements with MAGE.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
            Reach the Abqaiq office for project inquiries, equipment rental needs, and
            company information.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <ButtonLink href="/contact" variant="light">
            Contact Us
          </ButtonLink>
          <ButtonLink href={`mailto:${site.email}`} variant="primary">
            Email MAGE
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
