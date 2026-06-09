import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeading
        index="01"
        title="Experience & impact"
        subtitle="From Sev-1 incident response at scale to shipping production agentic AI."
      />

      {/* Timeline: a single hairline rail with nodes for each role. */}
      <div className="relative">
        <div className="absolute left-0 top-2 hidden h-full w-px bg-border sm:block" />

        <div className="space-y-12">
          {experience.map((job, i) => (
            <Reveal key={job.role + job.company} delay={i * 0.05}>
              <article className="relative grid gap-6 sm:grid-cols-[200px_1fr] sm:pl-10">
                <span className="absolute left-0 top-2 hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-accent bg-background sm:block" />

                <div className="sm:pt-1">
                  <p className="font-mono text-xs text-muted">{job.period}</p>
                  <p className="mt-2 text-sm font-medium text-foreground">{job.company}</p>
                  <p className="text-sm text-muted">{job.location}</p>
                </div>

                <div className="group rounded-2xl border border-border bg-surface/40 p-6 transition-colors hover:border-accent/40">
                  <h3 className="text-lg font-semibold tracking-tight">{job.role}</h3>
                  <ul className="mt-4 space-y-3">
                    {job.points.map((p, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
