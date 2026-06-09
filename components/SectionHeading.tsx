import Reveal from "./Reveal";

type Props = {
  index: string;
  title: string;
  subtitle?: string;
};

/** Consistent editorial section header: monospace index + title. */
export default function SectionHeading({ index, title, subtitle }: Props) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs text-accent">
        <span>{index}</span>
        <span className="h-px w-8 bg-accent/40" />
      </div>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base text-muted">{subtitle}</p>}
    </Reveal>
  );
}
