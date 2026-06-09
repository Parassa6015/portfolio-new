import { profile } from "@/lib/data";
import Reveal from "./Reveal";

const socials = [
  { label: "GitHub", href: profile.socials.github },
  { label: "LinkedIn", href: profile.socials.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
];

export default function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-border">
      <div className="bg-aura pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-5xl px-6 py-28">
        <Reveal>
          <p className="font-mono text-xs text-accent">04 / Contact</p>
          <h2 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            Let&apos;s build something
            <span className="text-accent"> resilient.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base text-muted">
            I&apos;m open to new-grad Software Engineer and AI Engineer roles for 2026.
            The fastest way to reach me is email.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            {profile.email}
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </Reveal>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {profile.name}. Built with Next.js, Tailwind & Framer Motion.
          </p>
          <div className="flex gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
