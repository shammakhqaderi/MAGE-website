import Image from "next/image";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { allProjects } from "@/lib/content";

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Project gallery"
        description="A responsive gallery based on the project picture concept from the existing website."
        image="https://mage-sa.com/images/slide/1429032158.jpg"
      />

      <section className="section-pad bg-white">
        <Container>
          <SectionHeader
            eyebrow="Gallery"
            title="Project pictures"
            description="Placeholder references point to the legacy project images and can be replaced with final project photography."
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allProjects.map((project) => (
              <figure
                key={`${project.status}-${project.slug}`}
                className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm"
              >
                <div className="relative h-56 bg-zinc-200">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <figcaption className="p-4 text-sm font-semibold text-mage-graphite">
                  {project.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
