import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Layout, Lightbulb, TrendingUp } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, SITE_INFO } from '../data/portfolio';

const iconMap = {
  lightbulb: Lightbulb,
  layout: Layout,
  trending: TrendingUp,
  cpu: Cpu,
};

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#0c0c0f]/70 border-y border-white/[0.05] overflow-hidden">
      {/* Subtle section glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-48 -translate-y-1/2 h-[460px] w-[460px] rounded-full bg-violet-600/12 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Portrait Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="group relative w-full max-w-[380px]">
            {/* Ambient halo behind frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-violet-600/25 via-transparent to-blue-600/25 blur-2xl opacity-80 transition-opacity duration-500 group-hover:opacity-100"
            />

            {/* Sculpted Arch Glass Studio Frame — cleanly frames the rounded close-up portrait */}
            <div className="relative rounded-t-full rounded-b-[42px] border border-white/12 bg-gradient-to-b from-[#16161d] via-[#111116] to-[#0b0b0e] p-3 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] overflow-hidden">
              <div className="relative rounded-t-full rounded-b-[32px] bg-gradient-to-b from-violet-500/15 via-indigo-500/8 to-blue-500/12 overflow-hidden aspect-[4/4.6] flex items-end justify-center border border-white/[0.06]">
                {/* Inner soft spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.28),rgba(59,130,246,0.12)_45%,transparent_72%)]"
                />
                {/* Close-up portrait shifted subtly up to eliminate empty transparent headroom */}
                <img
                  src={SITE_INFO.images.about}
                  alt="Close-up professional portrait of Gowtham Raj"
                  width={768}
                  height={1034}
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 w-[106%] max-w-none h-auto object-contain object-bottom translate-y-[4%] select-none transition-transform duration-500 ease-out group-hover:scale-[1.03] drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                />
                {/* Seamless bottom fade matching the rounded cutout */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0b0e] via-[#0b0b0e]/50 to-transparent z-20"
                />
              </div>

              {/* Subtle identity caption bar inside frame */}
              <div className="mt-3 px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between">
                <div>
                  <p className="font-display text-sm font-bold text-white leading-tight">
                    {SITE_INFO.name}
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Web • Digital Marketing • AI
                  </p>
                </div>
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-r from-violet-400 to-blue-400 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Copy & Highlights Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-violet-300">
              <span className="h-px w-6 bg-violet-400/70" aria-hidden="true" />
              About Me
            </span>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
              More Than Just a{' '}
              <span className="text-gradient">Digital Creator.</span>
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-[17px] leading-relaxed text-zinc-400">
              <p>{SITE_INFO.introduction}</p>
              <p>
                I&apos;m passionate about technology, creativity, and digital innovation. I
                enjoy designing websites, exploring digital marketing strategies, and
                developing technology-driven projects.
              </p>
              <p>
                My journey involves learning, experimenting, and turning new ideas into
                practical digital solutions. I believe every brand deserves a strong digital
                identity and every idea deserves a beautiful online presence.
              </p>
            </div>
          </motion.div>

          {/* 4 Highlights */}
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4"
                >
                  <span className="shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/15 border border-violet-400/25 text-violet-300">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm sm:text-[15px] font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Secondary Action Pair */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white hover:border-violet-400/50 hover:bg-violet-500/10 transition-all"
            >
              <span>View My Work</span>
              <ArrowRight
                className="w-4 h-4 text-violet-300 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white transition-colors px-2 py-2"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
