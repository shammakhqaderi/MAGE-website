import { Container } from "./Container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
};

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section
      className="relative isolate overflow-hidden bg-mage-graphite py-24 text-white"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(24,24,27,0.90), rgba(24,24,27,0.72), rgba(24,24,27,0.36)), url(${image})`,
        backgroundPosition: "center",
        backgroundSize: "cover"
      }}
    >
      <Container>
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase text-lime-300">{eyebrow}</p>
          <h1 className="text-4xl font-bold leading-tight">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-zinc-100">{description}</p>
        </div>
      </Container>
    </section>
  );
}
