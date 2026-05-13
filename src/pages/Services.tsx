import React from 'react';
import { PageHero } from '@/components/PageHero';
import { Utensils, Flower2, Music, Sparkles } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: "Catering & Culinary",
      desc: "Our master chefs design bespoke menus ranging from traditional multi-course Indian feasts to modern international gastronomy. Every dish is a masterpiece.",
      icon: Utensils
    },
    {
      title: "Royal Decors",
      desc: "In-house design architects that transform our halls into your exact vision, complete with imported florals and custom prop fabrication.",
      icon: Flower2
    },
    {
      title: "Entertainment",
      desc: "From classical musicians to celebrity DJs, we curate the perfect auditory experience with our state-of-the-art acoustic setups.",
      icon: Music
    },
    {
      title: "Event Planning",
      desc: "A dedicated concierge team manages every detail—logistics, vendor coordination, and day-of execution—so you can simply be a guest at your own wedding.",
      icon: Sparkles
    }
  ];

  return (
    <div className="w-full bg-vivah-dark">
      <PageHero 
        title="Services" 
        subtitle="Curating the extraordinary"
        image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      />

      <section className="py-24 container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {services.map((service, idx) => (
             <div key={idx} className="flex space-x-8 items-start group">
               <div className="w-16 h-16 shrink-0 rounded-full border border-white/10 flex items-center justify-center group-hover:border-vivah-gold transition-colors">
                 <service.icon className="w-6 h-6 text-vivah-gold" />
               </div>
               <div>
                 <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                 <p className="text-vivah-ivory/60 leading-relaxed">{service.desc}</p>
               </div>
             </div>
          ))}
        </div>
      </section>
    </div>
  );
}
