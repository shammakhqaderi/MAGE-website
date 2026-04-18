import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { site } from "@/lib/content";

const contactRows = [
  ["Address", site.address],
  ["Phone", site.phone],
  ["Fax", site.fax],
  ["Email", site.email],
  ["Website", site.website]
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact MAGE"
        description="Reach Mohammed A. Al Qurman Gen. Cont. Est. in Abqaiq, Kingdom of Saudi Arabia."
        image="https://mage-sa.com/images/slide/1429032426.jpg"
      />

      <section className="section-pad bg-white">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeader
              eyebrow="Contact Details"
              title="Abqaiq office information"
              description="The contact details below are preserved from the existing website."
            />
            <div className="mt-8 space-y-4">
              {contactRows.map(([label, value]) => (
                <div key={label} className="rounded-lg border border-zinc-200 bg-zinc-50 p-5">
                  <p className="text-sm font-bold uppercase text-mage-green">{label}</p>
                  <p className="mt-2 leading-7 text-mage-graphite">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-lg bg-mage-graphite p-8 text-white">
            <p className="text-sm font-bold uppercase text-lime-300">Send Inquiry</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight">
              Any Questions? Mail us at {site.email}
            </h2>
            <p className="mt-4 leading-8 text-zinc-200">
              Use the company email or phone number for project inquiries, contracting
              information, and equipment rental communication.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`mailto:${site.email}`} variant="light">
                Email MAGE
              </ButtonLink>
              <ButtonLink href={`http://${site.website}`} variant="primary">
                Visit Website
              </ButtonLink>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
