import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/profile";

const Footer = () => (
  <footer className="relative border-t border-white/[0.07] pt-8 pb-28 sm:pt-10 lg:pb-10">
    <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-5">
      <div className="flex items-center gap-2.5">
        <img src="/favicon.svg" alt="" width={28} height={28} className="w-7 h-7" />
        <span className="text-zinc-400 text-sm text-center sm:text-left">
          © {new Date().getFullYear()} {profile.name}
        </span>
      </div>
      <div className="flex items-center gap-1 text-zinc-500">
        {[
          { href: profile.socials.linkedin, icon: Linkedin, label: "LinkedIn" },
          { href: profile.socials.github, icon: Github, label: "GitHub" },
          { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
        ].map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={s.label}
            className="grid place-items-center w-10 h-10 rounded-full hover:bg-white/10 hover:text-white transition-colors"
          >
            <s.icon size={17} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
