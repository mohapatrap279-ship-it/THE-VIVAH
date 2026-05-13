import React from 'react';
import { PageHero } from '@/components/PageHero';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export default function Enclave() {
  return (
    <div className="w-full">
      <PageHero 
        title="ENCLAVE" 
        subtitle="Minimal Modern Intimacy"
        image="https://images.unsplash.com/photo-1522413452208-9969062f8ea3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
      />

      <section className="py-24 bg-vivah-dark">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
              Where Every Detail <br/><span className="text-vivah-champagne italic font-light">Feels Personal</span>
            </h2>
            <p className="text-vivah-ivory/60 leading-relaxed text-lg mb-16">
              The Enclave is designed for intimate gatherings—perfect for magical Haldi ceremonies, elegant engagements, and bespoke corporate events. It features warm acoustic wood paneling and soft ambient lighting.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glassmorphism p-8 rounded-sm">
                <div className="text-vivah-champagne font-serif text-4xl mb-2">50 - 300</div>
                <div className="text-xs uppercase tracking-widest text-vivah-ivory/50">Guest Capacity</div>
              </div>
              <div className="glassmorphism p-8 rounded-sm">
                <div className="text-vivah-champagne font-serif text-4xl mb-2">Private</div>
                <div className="text-xs uppercase tracking-widest text-vivah-ivory/50">Lounge Area</div>
              </div>
              <div className="glassmorphism p-8 rounded-sm">
                <div className="text-vivah-champagne font-serif text-4xl mb-2">Bespoke</div>
                <div className="text-xs uppercase tracking-widest text-vivah-ivory/50">Lighting Control</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-vivah-darker">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center flex-row-reverse">
            <div className="order-2 md:order-1">
              <div className="relative aspect-square">
                <div className="absolute inset-0 bg-vivah-champagne/10 rotate-3 rounded-xl transition-transform hover:rotate-6"></div>
                <img src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Enclave Setup" className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-2xl" />
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-8">
              <h3 className="text-3xl font-serif">Versatile Layouts</h3>
              <p className="text-vivah-ivory/60">
                Whether you need a cocktail setup for a networking event, or a traditional floral mandap for an intimate ceremony, Enclave's adaptable architecture makes it possible.
              </p>
              <Button variant="outline" className="border-vivah-champagne text-vivah-champagne hover:bg-vivah-champagne hover:text-vivah-dark">
                View Layouts
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
