import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

const services = [
  {
    title: 'Eye Examination',
    desc: 'Comprehensive eye health check including vision testing, eye pressure measurement, and retina screening. We use advanced diagnostic equipment to detect issues early and provide accurate, personalised prescriptions.',
    image: '/service-eye-test.jpeg',
  },
  {
    title: 'Prescription Glasses',
    desc: 'From everyday wear to specialised lenses, we design prescription glasses tailored to your lifestyle. Our experts help you choose frames that match your face shape, comfort needs, and visual clarity requirements.',
    image: '/service-glasses.jpeg',
  },
  {
    title: 'Contact Lenses',
    desc: 'Soft, rigid, daily, or extended wear – we offer a wide range of contact lenses with professional fitting and guidance. We ensure proper hygiene, comfort, and vision quality for first-time as well as regular lens users.',
    image: '/service-contacts.jpeg',
  },
  {
    title: 'Sunglasses',
    desc: 'Protect your eyes from harmful UV rays with high-quality sunglasses, available in both prescription and non-prescription options. Choose from classic, sporty, and designer styles that blend eye protection with fashion.',
    image: '/service-sunglasses.jpeg',
  },
];

function Service() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % services.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="services"
      className="relative w-full bg-[#050816] py-16 scroll-mt-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[420px] rounded-3xl overflow-hidden bg-white/5 border border-white/12 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
          >
            <img
              src={services[index].image}
              alt={services[index].title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-black/40" />

            <div className="relative z-10 h-full flex items-center px-6 sm:px-8 py-8 sm:py-10">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-xl font-body"
              >
                <p className="text-[11px] uppercase tracking-wider text-indigo-300 mb-3">
                  Our Services
                </p>

                <h2 className="font-heading text-3xl md:text-4xl text-white mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  {services[index].title}
                </h2>

                <p className="text-slate-200/95 mb-6 text-sm sm:text-base drop-shadow-[0_1px_5px_rgba(0,0,0,0.9)]">
                  {services[index].desc}
                </p>

                <Button className="rounded-full bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-2.5 shadow-lg shadow-indigo-500/40 transition-all hover:-translate-y-1">
                  Know More
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex justify-center gap-3 z-20">
          {services.map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full transition-all ${
                i === index ? 'bg-indigo-400 scale-125' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Service;
