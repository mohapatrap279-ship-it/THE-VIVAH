import React, { useState } from 'react';
import { PageHero } from '@/components/PageHero';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const CATEGORIES = ["All", "Weddings", "Reception", "Haldi & Mehendi", "Corporate"];

const GALLERY_IMAGES = [
  { id: 1, category: "Weddings", src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80", span: "md:col-span-2 md:row-span-2" },
  { id: 2, category: "Reception", src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80", span: "md:col-span-1 md:row-span-1" },
  { id: 3, category: "Haldi & Mehendi", src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=600&q=80", span: "md:col-span-1 md:row-span-1" },
  { id: 4, category: "Weddings", src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80", span: "md:col-span-1 md:row-span-2" },
  { id: 5, category: "Corporate", src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80", span: "md:col-span-2 md:row-span-1" },
  { id: 6, category: "Reception", src: "https://images.unsplash.com/photo-1544079870-8b1e06faec07?auto=format&fit=crop&w=600&q=80", span: "md:col-span-1 md:row-span-1" },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredImages = activeTab === "All" 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === activeTab);

  return (
    <div className="w-full bg-vivah-dark">
      <PageHero 
        title="Gallery" 
        subtitle="A visual journey of timeless moments"
        image="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
      />

      <section className="py-24 max-w-[1400px] mx-auto px-6">
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-sm tracking-widest uppercase transition-all duration-300",
                activeTab === cat 
                  ? "bg-vivah-gold text-vivah-dark" 
                  : "bg-transparent border border-white/20 text-vivah-ivory/60 hover:text-vivah-ivory hover:border-white/40"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid Simulation */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-4 auto-rows-[300px] gap-6">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                layout
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={cn("relative overflow-hidden group rounded-sm cursor-pointer", img.span)}
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center">
                  <span className="text-vivah-gold font-serif text-xl tracking-widest uppercase transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">{img.category}</span>
                </div>
                <img 
                  src={img.src} 
                  alt={img.category}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
