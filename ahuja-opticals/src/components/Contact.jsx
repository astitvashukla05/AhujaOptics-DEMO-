import React from 'react';
import { motion } from 'framer-motion';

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

function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full bg-[#050816] py-16 sm:py-20 text-slate-100 scroll-mt-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 font-body">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mb-8 sm:mb-10"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-indigo-300 mb-2">
            Contact & Location
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl mb-3">
            Visit Ahuja Opticals
          </h2>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
            Have a question or want to visit us for an eye test? Here are our
            contact details, opening hours, and store location so you can reach
            us easily.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid gap-8 md:grid-cols-[1.1fr_1.2fr] rounded-3xl bg-white/5 border border-white/12 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.6)] p-5 sm:p-7 md:p-9"
        >
          <motion.div
            variants={itemVariants}
            className="space-y-7 sm:space-y-8"
          >
            <div className="space-y-3">
              <h3 className="font-heading text-lg sm:text-xl text-white mb-1">
                Contact Details
              </h3>
              <div className="space-y-2 text-sm text-slate-200">
                <div className="flex gap-3">
                  <span className="mt-0.5 text-indigo-400">📍</span>
                  <span>
                    Ahuja Opticals
                    <br />
                    Main Market Road, Kanpur, Uttar Pradesh
                  </span>
                </div>
                <div className="flex gap-3">
                  <span className="mt-0.5 text-indigo-400">📞</span>
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex gap-3">
                  <span className="mt-0.5 text-indigo-400">✉️</span>
                  <span>ahujaopticals@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-heading text-lg sm:text-xl text-white mb-1">
                Store Hours
              </h3>
              <div className="space-y-1.5 text-sm text-slate-200">
                <div className="flex justify-between max-w-xs">
                  <span>Monday – Saturday</span>
                  <span className="text-slate-100">10:00 AM – 8:00 PM</span>
                </div>
                <div className="flex justify-between max-w-xs">
                  <span>Sunday</span>
                  <span className="text-slate-100">Closed</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-[11px] sm:text-[12px] text-slate-300">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
                Walk-ins Welcome
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
                Call to Confirm Slot
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="rounded-2xl overflow-hidden border border-white/10 bg-black/40"
          >
            <iframe
              title="Ahuja Opticals Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14287.686652336673!2d80.331873!3d26.449925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c47b5c8b39e1b%3A0x123456789!2sKanpur!5e0!3m2!1sen!2sin!4v0000000000"
              width="100%"
              height="100%"
              className="w-full h-full min-h-[260px] md:min-h-[320px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
