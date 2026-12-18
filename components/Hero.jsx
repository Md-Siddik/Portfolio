import Image from "next/image";
import { profile, stats } from "@/lib/data";
import {
  GitHubIcon,
  LinkedInIcon,
  FacebookIcon,
  WhatsAppIcon,
  PhoneIcon,
  ExternalIcon,
} from "./icons";

const socials = [
  { icon: LinkedInIcon, href: profile.linkedin, label: "LinkedIn" },
  { icon: GitHubIcon, href: profile.github, label: "GitHub" },
  { icon: FacebookIcon, href: profile.facebook, label: "Facebook" },
  { icon: WhatsAppIcon, href: profile.whatsappLink, label: "WhatsApp" },
  { icon: PhoneIcon, href: `tel:${profile.phone.replace(/\s/g, "")}`, label: "Phone" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Background decor */}
      <div className="bg-grid absolute inset-0" />
      <div className="glow-orb -top-32 left-1/4 h-96 w-96 bg-brand-600" />
      <div className="glow-orb top-20 right-0 h-80 w-80 bg-cyan-500" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Text side */}
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for opportunities
          </div>

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-brand-300">
            Hi, I&apos;m
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Md Abu Siddik
            <span className="text-gradient block">MERN Stack Developer</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-400 md:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-medium text-brand-300">
              CSE Graduate
            </span>
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
              Data Engineer Intern @ BisViews
            </span>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
              Freelance Tutor on Preply
            </span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:scale-[1.03] hover:shadow-brand-500/50"
            >
              View My Work
              <ExternalIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10"
            >
              Let&apos;s Connect
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-400 transition-all hover:-translate-y-0.5 hover:border-brand-400/50 hover:text-white"
              >
                <s.icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Photo side */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-brand-600/40 via-cyan-500/20 to-emerald-400/30 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
            <Image
              src="/images/profile.jpg"
              alt="Md Abu Siddik"
              width={864}
              height={1290}
              priority
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="animate-float absolute -left-6 top-8 rounded-2xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-xl backdrop-blur-md md:-left-12">
            <p className="text-[11px] uppercase tracking-wider text-gray-500">Currently</p>
            <p className="mt-0.5 text-sm font-semibold text-white">Data Engineer Intern</p>
            <p className="text-xs text-brand-300">BisViews</p>
          </div>

          <div className="animate-float-slow absolute -right-4 bottom-24 rounded-2xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-xl backdrop-blur-md md:-right-10">
            <p className="text-[11px] uppercase tracking-wider text-gray-500">Teaching</p>
            <p className="mt-0.5 text-sm font-semibold text-white">MERN Stack</p>
            <p className="text-xs text-emerald-300">on Preply</p>
          </div>

          <div className="animate-float absolute -bottom-5 left-8 rounded-2xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-xl backdrop-blur-md [animation-delay:1.2s] md:left-4">
            <p className="text-[11px] uppercase tracking-wider text-gray-500">Goal</p>
            <p className="mt-0.5 text-sm font-semibold text-white">Relocate to Europe</p>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="relative mx-auto mt-20 max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink-900/80 px-6 py-6 text-center">
              <p className="font-display text-3xl font-bold text-gradient">{s.value}</p>
              <p className="mt-1 text-xs text-gray-400 md:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
