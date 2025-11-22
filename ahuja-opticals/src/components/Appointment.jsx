import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const containerVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: 'easeOut',
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
};

function Appointment() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="appointment"
      className="relative w-full bg-[#050816] py-16 sm:py-20 text-slate-100 scroll-mt-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 font-body">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="rounded-[28px] sm:rounded-[32px] bg-white/5 border border-white/15 backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.65)] px-5 py-8 sm:px-7 md:px-10 md:py-10 grid gap-8 sm:gap-10 md:grid-cols-[1.1fr_1fr]"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-indigo-300 mb-2">
                Book an Appointment
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl leading-tight">
                Schedule Your Eye Test Comfortably
              </h2>
              <p className="mt-3 text-sm md:text-base text-slate-300 leading-relaxed">
                Fill in your basic details and choose a preferred time. Our team
                will confirm your appointment shortly and guide you through
                every step of your visit.
              </p>
            </div>

            <div className="grid gap-3 text-sm text-slate-200">
              <div className="flex items-start gap-3">
                <span className="h-2 w-2 mt-1 rounded-full bg-emerald-400" />
                <span>Quick, stress-free eye testing process.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="h-2 w-2 mt-1 rounded-full bg-indigo-400" />
                <span>Personalised consultation by experts.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="h-2 w-2 mt-1 rounded-full bg-sky-400" />
                <span>Confirmation via call or WhatsApp.</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-[11px] text-slate-300">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
                ⏱ Takes less than 1 minute
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
                📍 In-store visit
              </span>
            </div>
          </motion.div>

          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="rounded-2xl bg-black/40 border border-white/15 backdrop-blur-2xl px-5 py-6 sm:px-6 sm:py-7 md:px-8 md:py-8 space-y-5"
          >
            <div className="grid gap-4 md:gap-5 md:grid-cols-2">
              <div>
                <label className="text-xs uppercase tracking-wide text-slate-400">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="mt-1 w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wide text-slate-400">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  className="mt-1 w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 md:gap-5 md:grid-cols-2">
              <div>
                <label className="text-xs uppercase tracking-wide text-slate-400">
                  Date
                </label>
                <input
                  type="date"
                  className="mt-1 w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wide text-slate-400">
                  Time Slot
                </label>
                <select
                  className="mt-1 w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500 outline-none"
                  required
                >
                  <option value="">Select time</option>
                  <option>10:00 AM – 12:00 PM</option>
                  <option>12:00 PM – 3:00 PM</option>
                  <option>3:00 PM – 6:00 PM</option>
                  <option>After 6:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wide text-slate-400">
                Notes (optional)
              </label>
              <textarea
                rows={3}
                placeholder="Mention any concerns or preferences..."
                className="mt-1 w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500 outline-none resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
              <Button
                type="submit"
                className="rounded-full px-8 py-2.5 text-sm font-medium bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-400 hover:to-purple-500 shadow-[0_10px_30px_rgba(99,102,241,0.6)] transition-all duration-300 hover:-translate-y-1"
              >
                Confirm Appointment
              </Button>

              <p className="text-[11px] text-slate-400">
                {submitted
                  ? 'Thank you! We will contact you shortly to confirm your slot.'
                  : 'You’ll receive confirmation shortly.'}
              </p>
            </div>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}

export default Appointment;
