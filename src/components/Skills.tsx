import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Megaphone, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

const iconMap = {
  code: Code2,
  megaphone: Megaphone,
  brain: Brain,
  wrench: Wrench,
};

const accentStyles = {
  purple: {
    iconBg: 'from-violet-500/25 to-purple-500/10 border-violet-400/30 text-violet-300',
    glow: 'group-hover:shadow-[0_0_45px_-16px_rgba(139,92,246,0.5)]',
    dot: 'bg-violet-400',
    chipHover: 'hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-100',
  },
  blue: {
    iconBg: 'from-blue-500/25 to-indigo-500/10 border-blue-400/30 text-blue-300',
    glow: 'group-hover:shadow-[0_0_45px_-16px_rgba(59,130,246,0.5)]',
    dot: 'bg-blue-400',
    chipHover: 'hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-100',
  },
  violet: {
    iconBg: 'from-indigo-500/25 to-violet-500/10 border-indigo-400/30 text-indigo-300',
    glow: 'group-hover:shadow-[0_0_45px_-16px_rgba(99,102,241,0.5)]',
    dot: 'bg-indigo-400',
    chipHover: 'hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-indigo-100',
  },
  cyan: {
    iconBg: 'from-sky-500/25 to-blue-500/10 border-sky-400/30 text-sky-300',
    glow: 'group-hover:shadow-[0_0_45px_-16px_rgba(56,189,248,0.45)]',
    dot: 'bg-sky-400',
    chipHover: 'hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-sky-100',
  },
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Subtle background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[-12%] h-[420px] w-[420px] rounded-full bg-blue-600/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-12%] h-[420px] w-[420px] rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-violet-300">
            <span className="h-px w-6 bg-violet-400/70" aria-hidden="true" />
            Core Capabilities
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
            Skills &amp; <span className="text-gradient">Digital Toolkit.</span>
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-zinc-400">
            A focused blend of web creation, digital marketing strategy, applied AI
            exploration, and modern design tools that help bring ideas to life.
          </p>
        </motion.div>

        {/* Skill Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = iconMap[group.icon];
            const style = accentStyles[group.accent];

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className={`group glass-card glass-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden ${style.glow}`}
              >
                {/* Top corner ambient sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br from-violet-500/12 to-blue-500/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br border ${style.iconBg} transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xs font-semibold tracking-[0.2em] text-zinc-500">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-zinc-400">
                    {group.subtitle}
                  </p>
                </div>

                {/* Skill Chips (No invented percentages or certifications) */}
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      key={`${group.title}-${skill}`}
                      className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm font-medium text-zinc-200 transition-all duration-200 ${style.chipHover}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${style.dot} opacity-80`}
                        aria-hidden="true"
                      />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
