import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Globe } from 'lucide-react';

function Footer() {
  return (
    <footer className="relative w-full bg-[#050816] text-slate-300">
      <div
        className="
          max-w-6xl mx-auto
          px-4 sm:px-6
          py-14 sm:py-18
          grid gap-10 sm:gap-12
          md:grid-cols-2 lg:grid-cols-4
          border-t border-white/10
          font-body
        "
      >
        <div className="space-y-4">
          <h3 className="font-heading text-xl text-white">
            Ahuja <span className="text-indigo-400">Opticals</span>
          </h3>

          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
            Advanced eye care, premium frames & trusted vision solutions in
            Kanpur.
          </p>

          <div className="flex gap-4 pt-2">
            <a
              href="#"
              className="p-2.5 rounded-full bg-white/5 border border-white/15 hover:border-indigo-400 hover:text-indigo-400 hover:shadow-[0_0_15px_rgba(99,102,241,0.5)] transition"
            >
              <Facebook size={16} />
            </a>
            <a
              href="#"
              className="p-2.5 rounded-full bg-white/5 border border-white/15 hover:border-indigo-400 hover:text-indigo-400 hover:shadow-[0_0_15px_rgba(99,102,241,0.5)] transition"
            >
              <Instagram size={16} />
            </a>
            <a
              href="#"
              className="p-2.5 rounded-full bg-white/5 border border-white/15 hover:border-indigo-400 hover:text-indigo-400 hover:shadow-[0_0_15px_rgba(99,102,241,0.5)] transition"
            >
              <Globe size={16} />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-white text-sm font-semibold tracking-wide">
            Navigation
          </h4>

          <ul className="space-y-2 text-sm">
            {[
              { name: 'Home', id: 'hero' },
              { name: 'Services', id: 'services' },
              { name: 'Products', id: 'products' },
              { name: 'Appointment', id: 'appointment' },
            ].map((link) => (
              <li key={link.name}>
                <a
                  href={`#${link.id}`}
                  className="inline-block hover:text-indigo-400 transition hover:translate-x-1"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-white text-sm font-semibold tracking-wide">
            Contact
          </h4>

          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <Phone size={16} className="text-indigo-400 mt-[2px]" />
              <span>+91 98765 43210</span>
            </div>

            <div className="flex items-start gap-3">
              <Mail size={16} className="text-indigo-400 mt-[2px]" />
              <span>ahujaopticals@gmail.com</span>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-indigo-400 mt-[2px]" />
              <span>Kanpur, Uttar Pradesh</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-white text-sm font-semibold tracking-wide">
            Operating Hours
          </h4>

          <div className="space-y-2 text-sm text-slate-400">
            <div className="flex justify-between max-w-xs">
              <span>Mon - Sat</span>
              <span className="text-slate-200">10:00 AM – 8:00 PM</span>
            </div>
            <div className="flex justify-between max-w-xs">
              <span>Sunday</span>
              <span className="text-slate-200">Closed</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6 text-center text-[11px] text-slate-500">
        © {new Date().getFullYear()} Ahuja Opticals. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
