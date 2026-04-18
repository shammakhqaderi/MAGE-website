import Image from "next/image";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { programs } from "@/lib/content";

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Safety Program and QA/QC Program"
        description="Detailed program content preserved from the legacy MAGE program pages."
        image="https://mage-sa.com/images/slide/1429030607.jpg"
      />

      <section className="section-pad bg-[#F8FAFC]">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#166534]">
              Company Programs
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-slate-800">
              Safety and quality programs
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              The visible legacy text from the Safety Program and QA/QC Program pages is
              included as editable structured content.
            </p>
          </div>

          <div className="mt-12 grid gap-8">
            {programs.map((program, index) => (
              <article
                key={program.slug}
                id={program.slug}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)]"
              >
                <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="relative flex min-h-96 items-center justify-center bg-white p-6 lg:h-full">
                      <Image
                        src={program.image}
                        alt={program.title}
                        width={720}
                        height={520}
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="max-h-[520px] w-full object-contain"
                        unoptimized
                      />
                    </div>
                  </div>

                  <div className="border-t border-slate-200 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
                    <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#166534]">
                      {program.title}
                    </p>
                    <h2 className="mt-4 text-3xl font-black text-slate-800">{program.title}</h2>
                    <p className="mt-4 text-lg leading-8 text-slate-600">{program.summary}</p>

                    <div className="mt-8 space-y-8">
                      {program.sections.map((section) => (
                        <section key={section.heading}>
                          <h3 className="border-l-4 border-[#22C55E] pl-4 text-2xl font-black text-slate-800">
                            {section.heading}
                          </h3>

                          {"quote" in section && section.quote ? (
                            <blockquote className="mt-5 rounded-lg border border-emerald-100 bg-emerald-50 p-5 text-base italic leading-8 text-slate-700">
                              &quot;{section.quote}&quot;
                            </blockquote>
                          ) : null}

                          <div className="mt-5 space-y-4 text-base leading-8 text-slate-600">
                            {section.paragraphs.map((paragraph) => (
                              <p key={paragraph}>{paragraph}</p>
                            ))}
                          </div>

                          {"bullets" in section && section.bullets?.length ? (
                            <ul className="mt-5 space-y-3 text-base leading-7 text-slate-700">
                              {section.bullets.map((bullet) => (
                                <li key={bullet} className="flex gap-3">
                                  <span className="mt-3 h-px w-6 shrink-0 bg-[#166534]" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </section>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
