import Reveal from "./Reveal";
import { projects, upcoming } from "@/lib/data";
import { ExternalIcon, RocketIcon, CodeIcon } from "./icons";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="glow-orb top-1/4 -right-40 h-96 w-96 bg-cyan-500" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">Selected Work</p>
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
            Projects & <span className="text-gradient">Ventures</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400">
            Real products I&apos;ve built and shipped — including a live platform for a Norwegian client
            and my own digital business.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-ink-900/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-500/10">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyan-500/20 text-brand-300">
                    <CodeIcon className="h-5 w-5" />
                  </div>
                  {p.featured && (
                    <span className="rounded-full bg-brand-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-300 ring-1 ring-brand-500/30">
                      Client Project
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-white">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{p.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] font-medium text-gray-300 ring-1 ring-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
                >
                  {p.linkLabel}
                  <ExternalIcon className="h-4 w-4" />
                </a>
              </article>
            </Reveal>
          ))}

          {/* Coming soon card */}
          <Reveal delay={200}>
            <article className="flex h-full flex-col rounded-2xl border border-dashed border-white/15 bg-ink-900/40 p-7">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                <RocketIcon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">{upcoming.title}</h3>
              <span className="mt-2 w-fit rounded-full bg-emerald-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/30">
                {upcoming.status}
              </span>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{upcoming.description}</p>
              <p className="mt-6 text-xs text-gray-500">
                Built on the MERN stack — updates coming soon.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
