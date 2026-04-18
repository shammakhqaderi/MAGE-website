import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/content";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article
      id={service.slug}
      className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-firm"
    >
      <div className="relative h-52 bg-zinc-200">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
          unoptimized
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-mage-graphite">{service.title}</h3>
        <p className="mt-3 text-sm leading-7 text-zinc-600">{service.summary}</p>
        <ul className="mt-5 grid gap-2 text-sm text-zinc-700">
          {service.points.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-md bg-mage-green" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <Link
          href={`/services#${service.slug}`}
          className="mt-6 inline-flex text-sm font-bold text-mage-green hover:text-mage-ink"
        >
          Know More
        </Link>
      </div>
    </article>
  );
}
