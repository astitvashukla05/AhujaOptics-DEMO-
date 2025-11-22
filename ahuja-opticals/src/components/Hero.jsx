import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import heroImage from '/hero-image.jpeg';

function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#050816] py-16 md:py-20 scroll-mt-28"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src={heroImage}
          alt="Optical clinic background"
          initial={{ scale: 1.06, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/95 via-[#020617]/85 to-[#020617]/30" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10 lg:gap-14 font-body"
      >
        <div className="w-full lg:w-[60%]">
          <div className="bg-white/5 border border-white/15 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl shadow-indigo-950/60">
            <p className="text-[11px] uppercase tracking-[0.3em] text-indigo-300 mb-3">
              Premium Eye Care • Ahuja Opticals
            </p>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight mb-4">
              See the world clearly with{' '}
              <span className="text-indigo-300">expert eye care</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-200/90 max-w-xl">
              From detailed eye examinations to designer frames and precision
              lenses, we provide complete vision care tailored to your needs.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <Button
                className="rounded-full bg-indigo-600 hover:bg-indigo-500 text-sm sm:text-base text-white px-8 py-2.5 shadow-lg shadow-indigo-500/40 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(79,70,229,0.6)]"
                type="button"
                onClick={() => scrollToSection('appointment')}
              >
                Book Eye Test
              </Button>

              <Button
                variant="outline"
                className="rounded-full border border-slate-200/40 bg-white/5 hover:bg-white/10 text-sm sm:text-base text-slate-100 px-8 py-2.5 backdrop-blur"
                type="button"
                onClick={() => scrollToSection('products')}
              >
                Browse Frames & Lenses
              </Button>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-[13px] text-slate-200/90">
              <div className="flex items-start gap-2">
                <span className="mt-[2px] h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <div>
                  <p className="font-semibold text-white">
                    10+ Years Experience
                  </p>
                  <p className="text-slate-300/80">
                    Trusted by families across the city.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="mt-[2px] h-1.5 w-1.5 rounded-full bg-indigo-400" />
                <div>
                  <p className="font-semibold text-white">
                    5000+ Happy Patients
                  </p>
                  <p className="text-slate-300/80">
                    Personalised prescriptions for every age.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="mt-[2px] h-1.5 w-1.5 rounded-full bg-sky-400" />
                <div>
                  <p className="font-semibold text-white">
                    Latest Testing Tech
                  </p>
                  <p className="text-slate-300/80">
                    Advanced diagnostics for accurate results.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
          className="w-full lg:w-[40%] flex justify-center lg:justify-end mt-2 lg:mt-0"
        >
          <div className="bg-black/40 border border-white/15 rounded-3xl p-5 md:p-6 backdrop-blur-xl text-sm text-slate-100 shadow-xl shadow-black/50 max-w-xs md:max-w-sm w-full">
            <p className="text-xs uppercase tracking-[0.22em] text-indigo-300 mb-2">
              today&apos;s availability
            </p>
            <p className="font-heading text-lg font-semibold mb-2">
              Book same-day eye checkup
            </p>
            <p className="text-slate-300/90 text-xs mb-4">
              Limited slots available for comprehensive eye exams and contact
              lens fittings.
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-300/80">Weekdays</span>
                <span className="text-slate-100 font-medium">
                  10:00 AM – 8:00 PM
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300/80">Weekends</span>
                <span className="text-slate-100 font-medium">
                  11:00 AM – 6:00 PM
                </span>
              </div>
            </div>

            <p className="mt-4 text-[11px] text-slate-400">
              Call us or book online to confirm your slot before visiting.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
