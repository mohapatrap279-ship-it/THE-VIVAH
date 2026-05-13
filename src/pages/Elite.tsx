import React from 'react';
import { PageHero } from '@/components/PageHero';
import { motion } from 'framer-motion';
import { Users, LayoutTemplate, Camera, Music, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function Elite() {
  return (
    <div className="w-full">
      <PageHero 
        title="ELITE" 
        subtitle="The Grand Luxury Banquet"
        image="https://images.unsplash.com/photo-1544079870-8b1e06faec07?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
      />

      <section className="py-24 bg-vivah-dark">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                A Canvas For <br/><span className="text-vivah-gold italic font-light">Royal Celebrations</span>
              </h2>
              <p className="text-vivah-ivory/60 leading-relaxed max-w-lg">
                The Elite hall is our flagship venue, designed for magnificent Indian weddings, grand receptions, and high-profile corporate galas. Featuring 30-foot ceilings, imported crystal chandeliers, and acoustic paneling.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                <div>
                  <div className="text-vivah-gold font-serif text-3xl mb-1">2000+</div>
                  <div className="text-xs uppercase tracking-widest text-vivah-ivory/50">Floating Capacity</div>
                </div>
                <div>
                  <div className="text-vivah-gold font-serif text-3xl mb-1">15,000</div>
                  <div className="text-xs uppercase tracking-widest text-vivah-ivory/50">Sq. Ft. Area</div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="rounded-sm w-full h-[300px] object-cover mt-12" alt="Elite Setup 1" />
              <img src="https://images.unsplash.com/photo-1561571403-16a7d5eb4515?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="rounded-sm w-full h-[300px] object-cover" alt="Elite Setup 2" />
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-24 bg-vivah-darker border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-serif mb-4">Elite Amenities</h3>
            <p className="text-vivah-ivory/50 text-sm tracking-widest uppercase">Everything you need for perfection</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: LayoutTemplate, title: "Flexible Stages", desc: "Customizable stage setups with motorized rigging." },
              { icon: Users, title: "Bridal Suite", desc: "Luxurious en-suite changing room with vanity." },
              { icon: Camera, title: "Photo Zones", desc: "Pre-designated royal entry and backdrop areas." },
              { icon: Music, title: "Sound System", desc: "Integrated JBL line array audio system." }
            ].map((item, idx) => (
              <div key={idx} className="p-8 border border-white/5 bg-white/[0.02] rounded-sm text-center group hover:bg-white/[0.04] transition-colors">
                <item.icon className="w-8 h-8 text-vivah-gold mx-auto mb-6 opacity-80" />
                <h4 className="font-serif text-xl mb-3">{item.title}</h4>
                <p className="text-sm text-vivah-ivory/50">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section className="py-32 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Book Elite" className="w-full h-full object-cover blur-sm brightness-50" />
        </div>
        <div className="relative z-10 text-center glassmorphism p-12 md:p-24 rounded-2xl border border-vivah-gold/20 max-w-3xl mx-4">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Reserve The Elite Hall</h2>
          <p className="mb-10 text-vivah-ivory/80">Experience luxury firsthand. Schedule a walkthrough with our event architects.</p>
          <Button variant="gold" size="lg" className="px-12">Submit Inquiry</Button>
        </div>
      </section>
    </div>
  );
}
