import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Service from '@/components/Service';
import Products from '@/components/Products';
import About from '@/components/About';
import Appointment from '@/components/Appointment';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <>
      <Navbar />

      <main className="bg-[#050816] text-slate-100 min-h-screen pt-[96px]">
        <Hero />

        <div className="space-y-32 py-20">
          <Service />
          <Products />
          <About />
          <Appointment />
          <Contact />
        </div>

        <Footer />
      </main>
    </>
  );
}

export default App;
