"use client";

import Image from "next/image";
import Link from "next/link";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  clients,
  companyIntro,
  completedProjects,
  heroSlides,
  ongoingProjects,
  services,
  site,
  trustIndicators,
  trustStats
} from "@/lib/content";
import { Container } from "./Container";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
      variants={reveal}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
};

function ArchitectButton({ href, children, variant = "solid" }: ButtonProps) {
  const className =
    variant === "solid"
      ? "border-[#166534] bg-[#166534] text-white hover:bg-[#14532d]"
      : "border-slate-300 bg-white text-slate-800 hover:border-[#166534] hover:text-[#166534]";

  const content = (
    <span
      className={`inline-flex min-h-12 items-center justify-center rounded-md border px-6 py-3 text-sm font-bold transition ${className}`}
    >
      {children}
    </span>
  );

  return (
    <motion.span
      className="inline-flex"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      {href.startsWith("mailto:") ? <a href={href}>{content}</a> : <Link href={href}>{content}</Link>}
    </motion.span>
  );
}

type CounterProps = {
  value: number;
  suffix: string;
};

function Counter({ value, suffix }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) {
      return;
    }

    const controls = animate(0, value, {
      duration: 1.35,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });

    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function SectionIntro({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#166534]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-black leading-tight text-slate-800 md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-slate-600">{text}</p>
    </Reveal>
  );
}

function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#F8FAFC]">
      <div className="architect-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <Container className="relative grid min-h-[calc(100vh-80px)] gap-12 py-20 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <Reveal>
          <div className="inline-flex items-center gap-3 border-l-4 border-[#22C55E] bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#166534] shadow-sm">
            {site.location}
          </div>
          <h1 className="mt-8 max-w-4xl text-5xl font-black leading-[1.02] text-slate-800 md:text-7xl">
            Engineering spaces, infrastructure, and field execution with precision.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600">
            {companyIntro[0]} Established in {site.founded}, MAGE operates from
            Abqaiq with a focus on quality, reliability, and long-term business
            relationships.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <ArchitectButton href="/services">Explore Services</ArchitectButton>
            <ArchitectButton href="/projects" variant="outline">
              View Projects
            </ArchitectButton>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative">
            <motion.div
              className="relative h-[540px] overflow-hidden rounded-lg border border-slate-200 bg-slate-200 shadow-[0_30px_80px_rgba(15,23,42,0.12)]"
              style={{ y: imageY }}
            >
              <Image
                src={heroSlides[4]?.image ?? heroSlides[0].image}
                alt="MAGE engineering project"
                fill
                priority
                sizes="(min-width: 1024px) 54vw, 100vw"
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-white/5" />
            </motion.div>
            <div className="absolute -bottom-8 left-6 right-6 grid gap-3 rounded-lg border border-slate-200 bg-white/90 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.14)] backdrop-blur md:left-auto md:w-80">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#166534]">
                Project Disciplines
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm font-semibold text-slate-700">
                {services.map((service) => (
                  <span key={service.slug} className="border-l border-slate-300 pl-3">
                    {service.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionIntro
          eyebrow="Services"
          title="Disciplines arranged with architectural clarity."
          text="The service categories stay faithful to the legacy MAGE structure while the layout becomes quieter, cleaner, and easier to scan."
        />

        <div className="mt-14 grid border-y border-slate-200 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.05}>
              <motion.article
                className="group h-full border-b border-slate-200 bg-white p-7 transition md:border-r lg:border-b-0"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                <div className="mb-8 h-px w-16 bg-[#22C55E] transition group-hover:w-28" />
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-slate-400">
                  0{index + 1}
                </p>
                <h3 className="mt-5 text-2xl font-black text-slate-800">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{service.summary}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  {service.points.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-center gap-3">
                      <span className="h-px w-5 bg-[#166534]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectsSection() {
  const projects = [...ongoingProjects.slice(0, 4), ...completedProjects.slice(0, 5)];

  return (
    <section className="bg-[#F8FAFC] py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#166534]">
              Projects
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-slate-800 md:text-5xl">
              A measured project gallery with masonry rhythm.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Project titles and images are preserved from the ongoing and completed
              legacy galleries.
            </p>
            <div className="mt-8">
              <ArchitectButton href="/gallery" variant="outline">
                Open Gallery
              </ArchitectButton>
            </div>
          </Reveal>

          <div className="columns-1 gap-5 sm:columns-2 xl:columns-3">
            {projects.map((project, index) => (
              <Reveal key={`${project.status}-${project.slug}`} delay={index * 0.035}>
                <Link
                  href="/projects"
                  className="group mb-5 block break-inside-avoid overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(15,23,42,0.12)]"
                >
                  <div className={`relative ${index % 3 === 0 ? "h-80" : "h-60"} bg-slate-200`}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#166534]">
                      {project.status}
                    </p>
                    <h3 className="mt-2 text-lg font-black text-slate-800">{project.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function ClientsSection() {
  return (
    <section className="bg-white py-20">
      <Container>
        <SectionIntro
          eyebrow="Clients"
          title="Recognized client names from the legacy website."
          text="A restrained logo wall keeps the focus on trust and professional association."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {clients.map((client, index) => (
            <Reveal key={client.name} delay={index * 0.05}>
              <div className="flex min-h-32 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-7 transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={170}
                  height={90}
                  className="max-h-20 w-auto object-contain grayscale transition duration-300 hover:grayscale-0"
                  unoptimized
                />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="bg-[#E2E8F0] py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#166534]">
              Trust Indicators
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-slate-800 md:text-5xl">
              Reputation, quality, and steady project delivery.
            </h2>
            <div className="mt-8 grid gap-3">
              {trustIndicators.map((indicator) => (
                <div
                  key={indicator}
                  className="border-l-4 border-[#22C55E] bg-white px-5 py-4 text-sm font-semibold text-slate-700 shadow-sm"
                >
                  {indicator}
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {trustStats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.05}>
                <div className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-4 text-5xl font-black text-[#166534]">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{stat.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function CTASection() {
  return (
    <section className="bg-[#F8FAFC] py-24">
      <Container>
        <Reveal className="relative overflow-hidden rounded-lg border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] md:p-12">
          <div className="architect-grid absolute inset-0 opacity-45" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#166534]">
                Contact
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-slate-800 md:text-5xl">
                Discuss contracting, construction, or engineering requirements with MAGE.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                Reach the Abqaiq office for company information, project inquiries,
                and equipment rental communication.
              </p>
            </div>
            <ArchitectButton href={`mailto:${site.email}`}>Email {site.email}</ArchitectButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function ArchitecturalHome() {
  return (
    <div className="bg-[#F8FAFC]">
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <ClientsSection />
      <StatsSection />
      <CTASection />
    </div>
  );
}
