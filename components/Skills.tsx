import { skillGroups, education } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeading
        index="03"
        title="Focus areas"
        subtitle="Core competencies spanning distributed backend systems and applied AI."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.05}>
            <div className="h-full rounded-2xl border border-border bg-surface/40 p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                {g.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-border bg-background/40 px-3 py-1.5 text-sm text-foreground/90"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Education */}
      <Reveal className="mt-5">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {education.map((e) => (
            <div key={e.school} className="bg-surface/40 p-6">
              <p className="font-mono text-xs text-muted">{e.period}</p>
              <h3 className="mt-2 text-base font-semibold tracking-tight">{e.degree}</h3>
              <p className="text-sm text-muted">
                {e.school} · {e.detail}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
