import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '../data/portfolio';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socials = [
    { label: 'GitHub', href: SITE_INFO.socials.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: SITE_INFO.socials.linkedin, icon: LinkedInIcon },
    { label: 'Instagram', href: SITE_INFO.socials.instagram, icon: InstagramIcon },
  ];

  return (
    <footer className="relative bg-[#070709] border-t border-white/[0.08] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-violet-500/45 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 pb-10 border-b border-white/[0.07]">
          {/* Brand */}
          <div className="space-y-3">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 p-[1px]">
                <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#0b0b0f] font-display text-sm font-extrabold text-white">
                  {SITE_INFO.initials}
                  <span className="text-violet-400">.</span>
                </span>
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                {SITE_INFO.name}
              </span>
            </a>
            <p className="text-sm text-zinc-400">{SITE_INFO.title}</p>
          </div>

          {/* Quick Nav Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5">
            {NAV_LINKS.map((link) => (
              <a
                key={`footer-${link.id}`}
                href={link.href}
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-2.5">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={`footer-${label}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Gowtham Raj on ${label}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white transition-all"
              >
                <Icon className="w-[17px] h-[17px]" />
              </a>
            ))}
            <a
              href="#home"
              aria-label="Scroll back to top"
              className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/10 text-violet-200 hover:bg-violet-500/25 hover:text-white transition-all"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-zinc-500">
          <p>
            &copy; {currentYear} {SITE_INFO.name}. All rights reserved.
          </p>
          <p className="text-zinc-400">Designed with creativity and passion.</p>
        </div>
      </div>
    </footer>
  );
};
