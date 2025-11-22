import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Phone, Menu, X } from 'lucide-react';
import logo from '/logo.png';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' },
  { id: 'about', label: 'About' },
  { id: 'appointment', label: 'Appointment' },
  { id: 'contact', label: 'Contact' },
];

function Navbar() {
  const [active, setActive] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      let closestId = 'hero';
      let smallestDistance = Infinity;

      sections.forEach((section) => {
        const el = document.getElementById(section.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);

        if (distance < smallestDistance) {
          smallestDistance = distance;
          closestId = section.id;
        }
      });

      setActive(closestId);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    setMobileOpen(false);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.header
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 origin-center bg-gradient-to-r from-[#0f1733]/90 via-[#141b3d]/90 to-[#0f1733]/90 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.5)] rounded-b-3xl"
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-10 py-3 sm:py-4 min-h-[72px] sm:min-h-[90px] font-body">
        <div className="flex items-center gap-3 sm:gap-4">
          <img
            src={logo}
            alt="Ahuja Opticals"
            className="h-10 w-10 sm:h-12 sm:w-12 lg:h-16 lg:w-16 rounded-full object-cover shadow-lg shadow-indigo-500/40"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-sm sm:text-base font-semibold text-white">
              Ahuja <span className="text-indigo-400">Opticals</span>
            </span>
            <span className="text-[10px] sm:text-[11px] tracking-wide text-slate-400">
              Clear Vision Care
            </span>
          </div>
        </div>

        <div className="hidden lg:flex flex-1 justify-center">
          <div className="flex gap-8 xl:gap-10 text-sm font-medium">
            {sections.map((link) => (
              <button
                key={link.id}
                onClick={(e) => handleScrollTo(e, link.id)}
                className={`relative transition-all duration-300 ${
                  active === link.id
                    ? 'text-indigo-300'
                    : 'text-slate-200/80 hover:text-indigo-300'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] w-full bg-indigo-400 rounded-full transition-all duration-300 ${
                    active === link.id
                      ? 'opacity-100 scale-x-100'
                      : 'opacity-0 scale-x-0'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-5">
          <Button
            onClick={(e) => handleScrollTo(e, 'appointment')}
            className="rounded-full bg-indigo-600 hover:bg-indigo-500 text-sm text-white px-7 py-2.5 shadow-lg shadow-indigo-500/40 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(79,70,229,0.6)]"
          >
            Book Eye Test
          </Button>

          <motion.div
            whileHover={{ y: -3, scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="flex items-center gap-2 cursor-pointer text-slate-300 px-2 py-1 rounded-md hover:bg-indigo-500/10 hover:shadow-[0_0_10px_rgba(99,102,241,0.6)]"
          >
            <Phone size={14} className="text-indigo-400" />
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] text-slate-400">Contact Us</span>
              <span className="text-xs text-white font-medium">
                +91 98765 43210
              </span>
            </div>
          </motion.div>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <Button
            onClick={(e) => handleScrollTo(e, 'appointment')}
            className="rounded-full bg-indigo-600 hover:bg-indigo-500 text-xs sm:text-sm text-white px-4 sm:px-5 py-1.5 shadow-md shadow-indigo-500/40"
          >
            Book Test
          </Button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-full bg-white/5 border border-white/15 text-slate-100"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden px-4 sm:px-6 pb-4"
          >
            <div className="rounded-2xl bg-[#050818]/95 border border-white/12 backdrop-blur-xl shadow-[0_16px_60px_rgba(0,0,0,0.7)] flex flex-col gap-1 py-3">
              {sections.map((link) => (
                <button
                  key={link.id}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`text-left px-4 py-2 text-sm transition-all ${
                    active === link.id
                      ? 'text-indigo-300 bg-white/5'
                      : 'text-slate-200 hover:bg-white/5 hover:text-indigo-200'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              <div className="mt-2 px-4 pb-1 flex items-center gap-2 text-xs text-slate-300">
                <Phone size={14} className="text-indigo-400" />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
