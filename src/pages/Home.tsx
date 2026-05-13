import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Star, Heart, Camera, Users, Car, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  })
};

export default function Home() {
  return (
    <div className="w-full">
      {/* Cinematic Hero */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-vivah-dark/50 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-vivah-dark/20 to-vivah-dark z-10" />
          {/* Real video or beautiful image fallback */}
          <img 
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Luxury Wedding" 
            className="w-full h-full object-cover scale-105 animate-[slowZoom_20s_ease-in-out_infinite_alternate]"
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeIn}
          >
            <div className="mb-4 px-4 py-1 border border-white/10 bg-white/5 rounded-full text-[10px] uppercase tracking-[0.2em] text-vivah-champagne inline-block">
              India's Premier Luxury Wedding Destination
            </div>
          </motion.div>
          
          <motion.h1 
            initial="hidden"
            animate="visible"
            custom={1}
            variants={fadeIn}
            className="text-5xl md:text-7xl lg:text-[72px] font-serif italic text-white mb-6 leading-tight"
          >
            Where <span className="text-vivah-champagne not-italic">Celebrations</span> Become Timeless
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeIn}
             className="max-w-2xl text-lg text-white/60 font-light mb-12 leading-relaxed italic font-serif"
          >
            Experience a world of royal grandeur and modern sophistication. From grand celebrity weddings to intimate family gatherings, we craft memories that transcend generations.
          </motion.p>

          <motion.div 
            initial="hidden"
            animate="visible"
            custom={3}
            variants={fadeIn}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
          >
            <Button variant="gold" size="lg" className="w-full sm:w-auto">
              Book Venue Visit
            </Button>
            <Button variant="glass" size="lg" className="w-full sm:w-auto">
              Explore Halls
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        >
          <span className="text-xs uppercase tracking-widest text-vivah-ivory/50 mb-3">Scroll</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full h-1/2 bg-vivah-gold"
              animate={{ top: ['-50%', '100%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </motion.div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 border-b border-white/10 bg-black/50 backdrop-blur-xl relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, label: "Capacity", value: "Up to 2,500" },
              { icon: Car, label: "Parking", value: "500+ Vehicles" },
              { icon: Wind, label: "Luxury Suites", value: "12 Premium Rooms" },
              { icon: Star, label: "Rating", value: "5 Star Luxury" }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <stat.icon className="w-6 h-6 text-vivah-gold mb-3 opacity-60" />
                <span className="text-[10px] uppercase tracking-widest text-white/40 mb-1">{stat.label}</span>
                <span className="font-serif text-lg md:text-xl text-vivah-champagne">{stat.value}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Halls Showcase */}
      <section className="py-32 relative">
        <div className="absolute top-0 -inset-x-24 -translate-y-1/2 w-full h-[600px] bg-vivah-gold/5 blur-[120px] rounded-[100%] pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif mb-6"
            >
              The Venues
            </motion.h2>
            <p className="text-vivah-ivory/60 max-w-2xl mx-auto tracking-wide text-sm md:text-base">
              Two distinct atmospheres designed for absolute perfection. Choose the grand canvas of Elite or the intimate elegance of Enclave.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl mx-auto">
            {/* Elite Hall */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link to="/elite" className="group relative h-72 md:h-80 overflow-hidden border border-white/10 bg-vivah-darker flex flex-col justify-end p-8 cursor-pointer shadow-2xl block hover:border-vivah-gold/50 transition-colors duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
                <div className="absolute inset-0 bg-[#1a1a1a] opacity-40 group-hover:opacity-20 transition-opacity duration-500"></div>
                <img 
                  src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Elite Hall" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 mix-blend-overlay"
                />
                <div className="relative z-20">
                  <span className="text-[10px] uppercase tracking-widest text-vivah-gold mb-2 block font-bold">Grand Luxury</span>
                  <h3 className="text-3xl font-serif text-white mb-2 group-hover:text-vivah-champagne transition-colors">ELITE</h3>
                  <p className="text-xs text-white/50 tracking-wide">Ideal for 500 – 2500 Guests • Royal Decor • High Ceilings</p>
                </div>
                <div className="absolute top-6 right-6 z-20 opacity-40 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-6 h-6 text-vivah-gold" />
                </div>
              </Link>
            </motion.div>

            {/* Enclave Hall */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link to="/enclave" className="group relative h-72 md:h-80 overflow-hidden border border-white/10 bg-vivah-darker flex flex-col justify-end p-8 cursor-pointer shadow-2xl block hover:border-vivah-champagne/50 transition-colors duration-500 mt-0 md:mt-12">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
                <div className="absolute inset-0 bg-[#1a1a1a] opacity-40 group-hover:opacity-20 transition-opacity duration-500"></div>
                 <img 
                  src="https://images.unsplash.com/photo-1522413452208-9969062f8ea3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Enclave Hall" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 mix-blend-overlay"
                />
                <div className="relative z-20">
                  <span className="text-[10px] uppercase tracking-widest text-vivah-champagne mb-2 block font-bold">Modern Elegance</span>
                  <h3 className="text-3xl font-serif text-white mb-2 group-hover:text-vivah-champagne transition-colors">ENCLAVE</h3>
                  <p className="text-xs text-white/50 tracking-wide">Ideal for 100 – 500 Guests • Intimate Luxury • Elegant Lighting</p>
                </div>
                <div className="absolute top-6 right-6 z-20 opacity-40 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-6 h-6 text-vivah-champagne" />
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating CTA / Booking Banner */}
      <section className="py-24 bg-vivah-darker border-y border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-gradient-gold">Design Your Perfect Day</h2>
          <p className="text-vivah-ivory/60 mb-10 max-w-xl mx-auto">
            Our calendar fills up quickly for peak wedding seasons. Schedule a private viewing to secure your dates.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <Button variant="gold" size="lg">Secure Your Date</Button>
             <Button variant="outline" size="lg">WhatsApp Us</Button>
          </div>
        </div>
      </section>
      
      {/* CSS specific for animations inside */}
      <style>{`
        @keyframes slowZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}
