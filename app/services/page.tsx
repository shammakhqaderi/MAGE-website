import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/content";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Product & Service"
        title="Civil, mechanical, electrical, and equipment rental services"
        description="The service categories match the legacy MAGE website and remain focused on contracting, construction, and engineering."
        image="https://mage-sa.com/images/slide/1429032411.jpg"
      />

      <section className="section-pad bg-white">
        <Container>
          <SectionHeader
            eyebrow="Services"
            title="Legacy categories, modern presentation"
            description="Each service category is structured as editable data so future detail pages, images, and project references can be added easily."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
