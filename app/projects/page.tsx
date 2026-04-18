import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { completedProjects, ongoingProjects } from "@/lib/content";

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project"
        title="Ongoing and completed project pictures"
        description="The project structure preserves the old Ongoing Project and Completed Project categories."
        image="https://mage-sa.com/images/slide/1429032234.jpg"
      />

      <section className="section-pad bg-white">
        <Container>
          <SectionHeader
            eyebrow="Ongoing Project"
            title="Ongoing project gallery"
            description="Project picture titles extracted from the legacy ongoing project category."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ongoingProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-mage-concrete">
        <Container>
          <SectionHeader
            eyebrow="Completed Project"
            title="Completed project gallery"
            description="Project picture titles extracted from the legacy completed project category."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {completedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
