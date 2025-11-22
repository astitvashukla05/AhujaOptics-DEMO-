import React from 'react';
import { motion } from 'framer-motion';
import aboutUs from '../../about';

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: 'easeOut',
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
};

function About() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#050816] py-16 sm:py-20 text-slate-100 scroll-mt-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 font-body">
        <motion.div
          className="max-w-3xl mb-10 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-indigo-300 mb-3">
            About Ahuja Opticals
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl mb-3">
            Your Local Partner in Eye Care
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            At Ahuja Opticals, we combine careful eye testing, comfortable
            fittings, and a calm, friendly environment so every visit feels
            reassuring — not rushed.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid gap-6 sm:gap-8 md:grid-cols-2"
        >
          {aboutUs.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{
                y: -6,
                boxShadow: '0 20px 60px rgba(99,102,241,0.35)',
                scale: 1.01,
              }}
              transition={{ duration: 0.2 }}
              className="relative rounded-[22px] sm:rounded-[24px] bg-white/8 border border-white/15 backdrop-blur-2xl shadow-[0_12px_35px_rgba(0,0,0,0.55)] p-6 sm:p-7 md:p-8 flex flex-col gap-4"
            >
              <span className="self-start inline-flex items-center text-[10px] tracking-[0.18em] uppercase text-indigo-300 bg-indigo-500/10 border border-indigo-400/40 rounded-full px-3 py-1">
                {item.label}
              </span>

              <h3 className="font-heading text-base sm:text-lg md:text-xl text-white">
                {item.title}
              </h3>

              <p className="text-sm text-slate-200/95 leading-relaxed">
                {item.text}
              </p>

              <ul className="mt-1 space-y-1.5 text-[13px] text-slate-300">
                {item.points.map((point, i) => (
                  <li key={i} className="flex gap-2 items-start">
                    <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-indigo-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default About;
