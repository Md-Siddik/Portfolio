import Reveal from "./Reveal";
import { profile } from "@/lib/data";
import {
  PhoneIcon,
  WhatsAppIcon,
  LinkedInIcon,
  FacebookIcon,
  GitHubIcon,
  ExternalIcon,
} from "./icons";

const channels = [
  {
    icon: PhoneIcon,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: profile.whatsapp,
    href: profile.whatsappLink,
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "md-abu-siddik",
    href: profile.linkedin,
    display: "linkedin.com/in/md-abu-siddik",
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    value: "md.abu.siddik",
    href: profile.facebook,
    display: "facebook.com/md.abu.siddik",
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "Md-Siddik",
    href: profile.github,
    display: "github.com/Md-Siddik",
  },
  {
    icon: ExternalIcon,
    label: "Preply Profile",
    value: "MERN Stack Tutor",
    href: profile.preply,
    display: "preply.in — view profile",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="glow-orb bottom-0 left-1/3 h-96 w-96 bg-brand-600" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">Get In Touch</p>
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
            Let&apos;s build something <span className="text-gradient">together</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Whether it&apos;s a project, a tutoring session, a job opportunity or a collaboration —
            my inbox is always open.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 60}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-900/70 p-5 transition-all hover:-translate-y-0.5 hover:border-brand-500/40 hover:bg-ink-800/70"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyan-500/20 text-brand-300 transition-colors group-hover:text-white">
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">{c.label}</p>
                  <p className="truncate text-sm font-semibold text-white">{c.display ?? c.value}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
