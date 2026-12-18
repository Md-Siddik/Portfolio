import Reveal from "./Reveal";
import { experience } from "@/lib/data";
import { BriefcaseIcon, ExternalIcon } from "./icons";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal className="text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">Journey</p>
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
            My <span className="text-gradient">Experience</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            From recruiting talent to building products — a path that combines people skills
            with engineering and teaching.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-brand-500/60 via-cyan-400/40 to-transparent md:left-1/2" />

          <div className="space-y-10">
            {experience.map((job, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal key={job.role + job.period} delay={i * 80}>
                  <div
                    className={`relative flex flex-col gap-4 pl-14 md:w-1/2 md:pl-0 ${
                      left
                        ? "md:pr-12 md:text-right"
                        : "md:ml-auto md:pl-12"
                    }`}
                  >
                    {/* Dot */}
                    <span
                      className={`absolute top-1 flex h-10 w-10 items-center justify-center rounded-full border shadow-lg ${
                        left ? "left-0 md:-right-5 md:left-auto" : "left-0 md:-left-5"
                      } ${
                        job.current
                          ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300"
                          : "border-brand-400/50 bg-brand-500/10 text-brand-300"
                      }`}
                    >
                      <BriefcaseIcon className="h-4 w-4" />
                    </span>

                    <div
                      className={`rounded-2xl border p-6 transition-all hover:border-white/20 ${
                        job.current
                          ? "border-emerald-400/20 bg-gradient-to-br from-emerald-400/5 to-transparent"
                          : "border-white/10 bg-ink-900/70"
                      }`}
                    >
                      <div className={`flex items-center gap-2 ${left ? "md:justify-end" : ""}`}>
                        <h3 className="font-display text-lg font-semibold text-white">{job.role}</h3>
                        {job.current && (
                          <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-brand-300">
                        {job.companyUrl ? (
                          <a
                            href={job.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-brand-200 hover:underline"
                          >
                            {job.company}
                          </a>
                        ) : (
                          job.company
                        )}
                        {job.company && job.period ? " · " : ""}
                        <span className="text-gray-500">{job.period}</span>
                      </p>
                      <ul className={`mt-4 space-y-2 ${left ? "md:items-end" : ""}`}>
                        {job.points.map((p) => (
                          <li key={p} className="flex items-start gap-2.5 text-sm text-gray-400">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                            <span className={left ? "md:text-right" : ""}>{p}</span>
                          </li>
                        ))}
                      </ul>
                      {job.link && (
                        <a
                          href={job.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 transition-colors hover:text-emerald-200"
                        >
                          {job.linkLabel}
                          <ExternalIcon className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
