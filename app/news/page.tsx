import Image from "next/image";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { newsItems } from "@/lib/content";

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News & Events"
        title="Latest News & Events"
        description="News entries preserved from the old website footer and news section."
        image="https://mage-sa.com/images/slide/1429032388.jpg"
      />

      <section className="section-pad bg-white">
        <Container>
          <SectionHeader
            eyebrow="Updates"
            title="Company news"
            description="The legacy website provided two news and events items, kept here as editable content."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {newsItems.map((item) => (
              <article
                key={item.slug}
                className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm"
              >
                <div className="relative h-64 bg-zinc-200">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold text-mage-graphite">{item.title}</h2>
                  <p className="mt-3 leading-7 text-zinc-600">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
