import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Globe,
  RefreshCw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { SERVICES } from '../data/portfolio';

const iconMap = {
  globe: Globe,
  trending: TrendingUp,
  refresh: RefreshCw,
  sparkles: Sparkles,
};

interface ServicesProps {
  onSelectService: (projectType: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-40 -translate-y-1/2 h-[480px] w-[480px] rounded-full bg-violet-600/12 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-violet-300">
            <span className="h-px w-6 bg-violet-400/70" aria-hidden="true" />
            Services
            <span className="h-px w-6 bg-violet-400/70" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
            How I Can Help <span className="text-gradient">Your Business.</span>
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-zinc-400">
            Practical, modern digital services tailored for freelance clients, startups,
            and growing brands looking to strengthen their online identity.
          </p>
        </motion.div>

        {/* 4 Service Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group glass-card glass-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Hover gradient top hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/15 border border-violet-400/25 text-violet-300 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <span className="font-display text-3xl font-extrabold text-white/[0.08] group-hover:text-violet-400/25 transition-colors">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-zinc-400">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-zinc-200"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-violet-300 border border-violet-400/25">
                          <Check className="w-3 h-3" aria-hidden="true" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.projectType)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white transition-colors group/btn cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-md"
                  >
                    <span>Discuss {service.title}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mt-14 relative rounded-3xl border border-violet-400/25 bg-gradient-to-r from-violet-600/18 via-indigo-600/14 to-blue-600/18 p-8 sm:p-10 backdrop-blur-xl overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
          />
          <div className="relative z-10">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Have a Project in Mind?{' '}
              <span className="text-gradient">Let&apos;s Discuss.</span>
            </h3>
            <p className="mt-2 text-sm sm:text-base text-zinc-300 max-w-xl">
              Whether you need a fresh website, a thoughtful redesign, or digital
              presence ideas, let&apos;s map out the next step together.
            </p>
          </div>
          <a
            href="#contact"
            className="relative z-10 shrink-0 inline-flex items-center gap-2 rounded-full btn-primary-glow px-7 py-3.5 text-sm sm:text-base font-semibold text-white"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
