import Reveal from "./Reveal";
import { profile, professionalStrengths, education } from "@/lib/data";
import { BriefcaseIcon, CodeIcon, GraduationIcon, RocketIcon, MapPinIcon } from "./icons";

const pillars = [
  {
    icon: CodeIcon,
    title: "Web Development",
    text: "Building full-stack applications with the MERN stack — from database schema to polished UI.",
  },
  {
    icon: GraduationIcon,
    title: "Teaching & Mentoring",
    text: "Teaching MERN stack development to students worldwide on Preply.",
  },
  {
    icon: BriefcaseIcon,
    title: "Data & HR",
    text: "Data engineering work at BisViews, backed by real HR and recruitment experience.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">About Me</p>
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
            Engineer by skill. <span className="text-gradient">People person</span> by experience.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <Reveal delay={80}>
              <p className="leading-relaxed text-gray-400">
                I&apos;m <span className="font-semibold text-white">{profile.name}</span> — a MERN stack
                developer who learned to code by building, and refined the craft by teaching it.
                I hold a <span className="text-white">Bachelor of Science in Computer Science &amp; Engineering</span>,
                and I currently work as a <span className="text-white">Data Engineer Intern at BisViews</span>.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <p className="leading-relaxed text-gray-400">
                Before my engineering path, I spent over a year in <span className="text-white">recruitment</span> and
                then 6 months in <span className="text-white">HR at BisViews</span>. That background gave me something
                most developers never get — a deep understanding of how teams are built, how people are hired,
                and how products actually serve real users.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="leading-relaxed text-gray-400">
                Today I teach <span className="text-white">MERN stack development on Preply</span> to students around the
                world, and I&apos;m building toward something bigger: an HR-tech product that merges my people expertise
                with my engineering skills.
              </p>
            </Reveal>
            <Reveal delay={230}>
              <p className="leading-relaxed text-gray-400">
                I work fast and learn continuously — including with modern AI tools like{" "}
                <span className="text-white">ChatGPT, Claude, Devin and Gemini</span> — which lets me
                ship products efficiently while keeping full ownership of the code I deliver.
              </p>
            </Reveal>

            {/* Europe relocation callout */}
            <Reveal delay={260}>
              <div className="flex items-start gap-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                <div>
                  <p className="text-sm font-semibold text-white">Based in Bangladesh — aiming for Europe</p>
                  <p className="mt-1 text-sm text-gray-400">
                    I&apos;m currently based in Bangladesh and actively working toward relocating to Europe.
                    Remote collaboration, freelance work and relocation opportunities are all welcome.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="space-y-5">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="group rounded-2xl border border-white/10 bg-ink-900/70 p-6 transition-all hover:border-brand-500/40 hover:bg-ink-800/70">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyan-500/20 text-brand-300">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{p.text}</p>
                </div>
              </Reveal>
            ))}

            <Reveal delay={280}>
              <div className="rounded-2xl border border-white/10 bg-ink-900/70 p-6">
                <div className="mb-4 flex items-center gap-3">
                  <RocketIcon className="h-5 w-5 text-emerald-300" />
                  <h3 className="font-display text-lg font-semibold text-white">Professional strengths</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {professionalStrengths.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-gray-300 ring-1 ring-white/10"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Education */}
        <Reveal delay={120} className="mt-16">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-ink-900/80 to-ink-800/50 p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/25 to-cyan-500/25 text-brand-300">
                  <GraduationIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Education</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white md:text-xl">
                    {education[0].degree}
                  </h3>
                  <p className="mt-1 text-sm text-gray-400">{education[0].note}</p>
                </div>
              </div>
              <span className="w-fit rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
                {education[0].period}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
