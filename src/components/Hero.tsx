import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Globe, Megaphone, Sparkles } from 'lucide-react';
import { SITE_INFO } from '../data/portfolio';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';

export const Hero: React.FC = () => {
  const socialLinks = [
    {
      label: 'GitHub',
      href: SITE_INFO.socials.github,
      icon: GitHubIcon,
    },
    {
      label: 'LinkedIn',
      href: SITE_INFO.socials.linkedin,
      icon: LinkedInIcon,
    },
    {
      label: 'Instagram',
      href: SITE_INFO.socials.instagram,
      icon: InstagramIcon,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-12 overflow-hidden"
    >
      {/* Ambient Grid & Gradient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ambient-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-[-10%] h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-8%] h-[540px] w-[540px] rounded-full bg-blue-600/20 blur-[130px]"
      />

      <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Small Label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-400" />
            </span>
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-violet-200">
              {SITE_INFO.heroLabel}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl sm:text-5xl xl:text-[3.9rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-white"
          >
            Turning Creative Ideas Into{' '}
            <span className="text-gradient-animated">Powerful Digital Experiences.</span>
          </motion.h1>

          {/* Professional Role Line */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-sm sm:text-base font-medium text-zinc-300 flex flex-wrap items-center gap-x-2.5 gap-y-1"
          >
            <span>Digital Marketer</span>
            <span className="text-violet-400" aria-hidden="true">|</span>
            <span>Website Developer</span>
            <span className="text-blue-400" aria-hidden="true">|</span>
            <span>AI Enthusiast</span>
          </motion.p>

          {/* Hero Description */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-400"
          >
            {SITE_INFO.heroDescription}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full btn-primary-glow px-7 py-3.5 text-sm sm:text-base font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm sm:text-base font-semibold text-zinc-100 backdrop-blur-md transition-all duration-200 hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <span>Explore My Projects</span>
              <ArrowRight
                className="w-4 h-4 text-violet-300 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex items-center gap-4"
          >
            <span className="text-xs uppercase tracking-[0.18em] text-zinc-500 font-medium">
              Connect
            </span>
            <span className="h-px w-8 bg-white/15" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Gowtham Raj on ${label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-all duration-200 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <Icon className="w-[18px] h-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Portrait Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <div className="relative w-full max-w-[460px] mx-auto pt-4">
            {/* Layered Backlight Studio Halo */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-12 bottom-6 rounded-full bg-gradient-to-tr from-violet-600/35 via-indigo-500/20 to-blue-500/35 blur-[70px]"
            />
            {/* Decorative Precision Ring */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 h-[330px] w-[330px] sm:h-[400px] sm:w-[400px] rounded-full border border-white/[0.07]"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 h-[270px] w-[270px] sm:h-[325px] sm:w-[325px] rounded-full border border-dashed border-violet-400/20"
            />

            {/* Main Uploaded Hero Photograph */}
            <div className="group relative z-10 flex justify-center">
              <img
                src={SITE_INFO.images.hero}
                alt="Gowtham Raj smiling and pointing forward"
                width={864}
                height={982}
                loading="eager"
                decoding="async"
                className="relative z-10 w-full max-w-[400px] sm:max-w-[440px] h-auto object-contain portrait-fade-bottom select-none transition-transform duration-500 ease-out group-hover:scale-[1.02] drop-shadow-[0_24px_45px_rgba(124,58,237,0.28)]"
              />
              {/* Bottom obsidian blend gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent z-20"
              />
            </div>

            {/* Floating Label 1: Digital Marketing */}
            <div className="animate-float-1 absolute top-14 -left-1 sm:-left-6 z-30 glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)] border border-white/12">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300 border border-blue-400/25">
                <Megaphone className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white whitespace-nowrap">
                Digital Marketing
              </span>
            </div>

            {/* Floating Label 2: Website Creator */}
            <div className="animate-float-2 absolute bottom-28 -right-1 sm:-right-6 z-30 glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)] border border-white/12">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300 border border-violet-400/25">
                <Globe className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white whitespace-nowrap">
                Website Creator
              </span>
            </div>

            {/* Floating Label 3: AI Enthusiast */}
            <div className="animate-float-3 absolute bottom-8 left-2 sm:left-0 z-30 glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)] border border-white/12">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/25">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white whitespace-nowrap">
                AI Enthusiast
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="relative z-20 mt-10 flex justify-center"
      >
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group flex flex-col items-center gap-2 text-zinc-500 hover:text-zinc-200 transition-colors"
        >
          <span className="text-[10px] tracking-[0.26em] uppercase font-medium">
            Scroll
          </span>
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1 group-hover:border-violet-400/60 transition-colors">
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-1 rounded-full bg-gradient-to-b from-violet-400 to-blue-400"
            />
          </span>
          <ArrowDown className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
};
