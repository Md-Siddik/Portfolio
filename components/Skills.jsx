import Reveal from "./Reveal";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="glow-orb top-1/3 -left-40 h-80 w-80 bg-brand-600" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">What I Work With</p>
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400">
            The tools I use to design, build and ship web applications — plus the professional
            strengths I bring from years of recruitment, HR and teaching.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 80}>
              <div className="h-full rounded-2xl border border-white/10 bg-ink-900/70 p-6 transition-all hover:border-brand-500/40">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-300">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-gray-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-400 to-cyan-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
