import Image from "next/image";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import {
  companyIntro,
  legacyNavigationGroups,
  missionVision,
  site
} from "@/lib/content";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Introduction, mission, vision, and company information"
        description="MAGE remains positioned as a Saudi contracting, construction, and engineering company operating from Abqaiq."
        image="https://mage-sa.com/images/mivi/1426879141.jpg"
      />

      <section className="section-pad bg-white">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Company Intro"
              title={`Welcome to ${site.legalName}`}
              description={companyIntro[0]}
            />
            <div className="mt-6 space-y-4 text-base leading-8 text-zinc-600">
              {companyIntro.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="relative h-80 overflow-hidden rounded-lg bg-zinc-200 lg:h-[430px]">
            <Image
              src="https://mage-sa.com/images/intro/1426858716.jpg"
              alt={`Welcome to ${site.legalName}`}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              unoptimized
            />
          </div>
        </Container>
      </section>

      <section className="section-pad bg-mage-concrete">
        <Container>
          <SectionHeader
            eyebrow="Mission & Vision"
            title="A reputation built on integrity, excellence, and leadership"
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {missionVision.map((item) => (
              <article key={item.title} className="rounded-lg bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-mage-graphite">{item.title}</h2>
                <p className="mt-4 leading-8 text-zinc-600">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-white">
        <Container>
          <SectionHeader
            eyebrow="Legacy Structure"
            title="Company information sections retained"
            description="The previous About Us menu included these company information areas, kept here so detailed content can be edited into the structured data later."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {legacyNavigationGroups[0].items.map((item) => (
              <article key={item} className="rounded-lg border border-zinc-200 p-6">
                <h3 className="text-lg font-bold text-mage-graphite">{item}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  Preserved from the existing website navigation.
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
