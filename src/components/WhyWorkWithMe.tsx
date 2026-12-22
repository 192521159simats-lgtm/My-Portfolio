import React from 'react';
import { motion } from 'framer-motion';
import { WHY_WORK_WITH_ME } from '../data/portfolio';

export const WhyWorkWithMe: React.FC = () => {
  return (
    <section
      aria-labelledby="why-work-heading"
      className="relative py-24 sm:py-28 bg-[#0c0c0f]/70 border-y border-white/[0.05] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-[380px] w-[520px] rounded-full bg-blue-600/10 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-blue-300">
            <span className="h-px w-6 bg-blue-400/70" aria-hidden="true" />
            The Value Approach
          </span>
          <h2
            id="why-work-heading"
            className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.025em] leading-[1.12] text-white"
          >
            Why Work <span className="text-gradient">With Me?</span>
          </h2>
        </motion.div>

        {/* Clean 6-column bento rhythm: 3 on top, 2 wider on bottom */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {WHY_WORK_WITH_ME.map((item, idx) => {
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className={`${spanClass} group glass-card glass-card-hover rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold text-gradient opacity-90">
                    {item.number}
                  </span>
                  <span className="h-px w-10 bg-gradient-to-r from-violet-400/60 to-transparent" aria-hidden="true" />
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
