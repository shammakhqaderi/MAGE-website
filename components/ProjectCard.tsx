import Image from "next/image";
import type { Project } from "@/lib/content";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-firm">
      <div className="relative h-56 bg-zinc-200">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
          unoptimized
        />
        <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1 text-xs font-bold text-mage-graphite">
          {project.status}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-mage-graphite">{project.title}</h3>
        <p className="mt-3 text-sm leading-7 text-zinc-600">{project.description}</p>
      </div>
    </article>
  );
}
