import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import PRODUCTS from '../../product_details';

const CATEGORIES = ['All', 'Frames', 'Sunglasses', 'Contact Lenses', 'Lenses'];

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: 'easeOut',
    },
  },
};

function Products() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="products"
      className="relative w-full bg-[#050816] py-16 sm:py-20 text-slate-100 scroll-mt-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 font-body space-y-8 sm:space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.3em] text-indigo-300">
              Our Collection
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl">
              Explore Our Eyewear
            </h2>
            <p className="text-sm text-slate-300 max-w-xl">
              Minimal, modern showcase of frames, sunglasses, and lenses to
              match different faces, styles, and budgets.
            </p>
          </div>

          <div className="flex w-full md:w-auto overflow-x-auto md:overflow-visible gap-2 pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap text-xs px-4 py-1.5 rounded-full border transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-indigo-500/80 text-white border-indigo-300 shadow-md shadow-indigo-400/40'
                    : 'bg-white/10 text-slate-100 border-white/20 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  boxShadow: '0 24px 70px rgba(15,23,42,0.9)',
                  scale: 1.02,
                }}
                transition={{ duration: 0.22 }}
                className="group relative rounded-3xl overflow-hidden bg-white/10 backdrop-blur-2xl border border-white/18 shadow-[0_12px_35px_rgba(0,0,0,0.55)] flex flex-col min-h-[400px] sm:min-h-[420px]"
              >
                <div className="h-48 sm:h-56 w-full overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="px-4 sm:px-5 py-5 flex flex-col gap-3 flex-1 bg-gradient-to-b from-slate-900/40 via-slate-900/10 to-slate-900/40">
                  <p className="text-[11px] text-indigo-300 uppercase tracking-wide">
                    {product.tag}
                  </p>

                  <h3 className="font-heading text-base sm:text-lg text-white">
                    {product.name}
                  </h3>

                  <div className="flex flex-wrap gap-2 mt-1">
                    {product.features.map((feature, i) => (
                      <span
                        key={i}
                        className="text-[11px] px-3 py-1 rounded-full bg-white/12 text-slate-100 border border-white/20 backdrop-blur-xl"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between text-xs text-slate-300 pt-2">
                    <span>Price Range</span>
                    <span className="text-white font-medium">
                      {product.priceRange}
                    </span>
                  </div>

                  <div className="pt-3 flex justify-center mt-auto">
                    <Button className="rounded-full px-5 py-1.5 text-xs bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-400/40">
                      View Details
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Products;
