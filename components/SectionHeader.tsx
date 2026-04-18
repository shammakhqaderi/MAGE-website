type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-bold uppercase text-mage-green">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-bold leading-tight text-mage-graphite">{title}</h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-zinc-600">{description}</p>
      ) : null}
    </div>
  );
}
