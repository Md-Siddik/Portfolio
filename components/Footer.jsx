import { profile } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, FacebookIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 bg-ink-900/50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold text-white">
            Siddik<span className="text-brand-400">.</span>
          </p>
          <p className="mt-1 text-sm text-gray-500">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: LinkedInIcon, href: profile.linkedin, label: "LinkedIn" },
            { icon: GitHubIcon, href: profile.github, label: "GitHub" },
            { icon: FacebookIcon, href: profile.facebook, label: "Facebook" },
            { icon: WhatsAppIcon, href: profile.whatsappLink, label: "WhatsApp" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-brand-400/50 hover:text-white"
            >
              <s.icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <p className="text-xs text-gray-600">MERN Stack · Data Engineering · Education</p>
      </div>
    </footer>
  );
}
