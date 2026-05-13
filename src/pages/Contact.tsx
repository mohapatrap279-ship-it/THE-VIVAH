import React, { useState } from 'react';
import { PageHero } from '@/components/PageHero';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';

const FUNNEL_STEPS = [
  "Event Type",
  "Select Hall",
  "Guest Count",
  "Select Date",
  "Contact Info"
];

export default function Contact() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    eventType: '',
    hall: '',
    guests: '',
    date: '',
    name: '',
    email: '',
    phone: ''
  });

  const nextStep = () => setStep(s => Math.min(s + 1, FUNNEL_STEPS.length));
  const prevStep = () => setStep(s => Math.max(s - 1, 0));

  const handleComplete = () => {
    // Ideally this goes to WhatsApp or an API
    setStep(FUNNEL_STEPS.length);
  };

  const renderStepContent = () => {
    switch(step) {
      case 0:
        return (
          <div className="grid grid-cols-2 gap-4">
            {['Wedding', 'Reception', 'Engagement', 'Corporate Gala', 'Birthday', 'Other'].map(type => (
              <button 
                key={type}
                onClick={() => { setFormData({...formData, eventType: type}); nextStep(); }}
                className={`p-6 border ${formData.eventType === type ? 'border-vivah-gold bg-vivah-gold/5' : 'border-white/10 hover:border-white/30'} text-center rounded-sm transition-all`}
              >
                <div className="font-serif text-xl">{type}</div>
              </button>
            ))}
          </div>
        );
      case 1:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button 
              onClick={() => { setFormData({...formData, hall: 'Elite'}); nextStep(); }}
              className={`text-left p-6 border ${formData.hall === 'Elite' ? 'border-vivah-gold bg-vivah-gold/5' : 'border-white/10 hover:border-white/30'} rounded-sm transition-all flex flex-col`}
            >
              <span className="font-serif text-3xl mb-2 text-vivah-gold">ELITE</span>
              <span className="text-xs uppercase tracking-widest text-vivah-ivory/50">Grand Luxury Banquet (Up to 2000 Guests)</span>
            </button>
            <button 
              onClick={() => { setFormData({...formData, hall: 'Enclave'}); nextStep(); }}
             className={`text-left p-6 border ${formData.hall === 'Enclave' ? 'border-vivah-champagne bg-vivah-champagne/5' : 'border-white/10 hover:border-white/30'} rounded-sm transition-all flex flex-col`}
            >
              <span className="font-serif text-3xl mb-2 text-vivah-champagne">ENCLAVE</span>
              <span className="text-xs uppercase tracking-widest text-vivah-ivory/50">Modern Intimate Space (Up to 300 Guests)</span>
            </button>
          </div>
        );
      case 2:
        return (
          <div className="grid grid-cols-2 gap-4">
            {['50-100', '100-300', '300-800', '800-1500', '1500+'].map(count => (
              <button 
                key={count}
                onClick={() => { setFormData({...formData, guests: count}); nextStep(); }}
                className={`p-6 border ${formData.guests === count ? 'border-vivah-gold bg-vivah-gold/5' : 'border-white/10 hover:border-white/30'} rounded-sm transition-all text-center font-serif text-xl`}
              >
                {count}
              </button>
            ))}
          </div>
        );
      case 3:
        return (
          <div className="flex flex-col space-y-6">
            <input 
              type="date" 
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full bg-transparent border-b border-white/20 py-4 text-xl font-serif text-vivah-ivory focus:outline-none focus:border-vivah-gold"
            />
            <Button onClick={nextStep} variant="gold" disabled={!formData.date}>Continue</Button>
          </div>
        );
      case 4:
        return (
          <div className="flex flex-col space-y-6">
            <input 
              type="text" placeholder="Full Name"
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full bg-transparent border-b border-white/20 py-4 font-serif text-vivah-ivory focus:outline-none focus:border-vivah-gold placeholder:text-vivah-ivory/30"
            />
            <input 
              type="email" placeholder="Email Address"
               value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full bg-transparent border-b border-white/20 py-4 font-serif text-vivah-ivory focus:outline-none focus:border-vivah-gold placeholder:text-vivah-ivory/30"
            />
            <input 
              type="tel" placeholder="Phone Number / WhatsApp"
               value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full bg-transparent border-b border-white/20 py-4 font-serif text-vivah-ivory focus:outline-none focus:border-vivah-gold placeholder:text-vivah-ivory/30"
            />
            <Button onClick={handleComplete} variant="gold" className="mt-4">Confirm Inquiry</Button>
          </div>
        );
      default:
        return (
          <div className="text-center py-12">
            <CheckCircle2 className="w-16 h-16 text-vivah-gold mx-auto mb-6" />
            <h3 className="text-3xl font-serif mb-4">Request Received</h3>
            <p className="text-vivah-ivory/60">Our hospitality team will contact you within 2 business hours.</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full bg-vivah-dark">
      <PageHero 
        title="Contact Us" 
        subtitle="Let's build something extraordinary"
        image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      />

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Contact Details */}
            <div className="lg:col-span-4 space-y-12">
              <div>
                <h2 className="text-3xl font-serif mb-6">Get in Touch</h2>
                <p className="text-vivah-ivory/60 mb-8 leading-relaxed">
                  Whether you have a fully formed vision or just beginning to dream, our planning team is ready to help coordinate your perfect event.
                </p>
                
                <div className="space-y-6 text-sm tracking-widest uppercase font-medium">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-vivah-gold mr-4 shrink-0" />
                    <span className="leading-loose">123 Luxury Avenue,<br/>Prestige Estate, Mumbai 400001</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-vivah-gold mr-4 shrink-0" />
                    <span>+91 98765 43210</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 text-vivah-gold mr-4 shrink-0" />
                    <span className="lowercase">inquiries@thevivah.com</span>
                  </div>
                </div>
              </div>

              <div className="p-8 border border-white/10 bg-white/[0.02]">
                <h4 className="font-serif text-xl mb-4">Visit Us</h4>
                <p className="text-vivah-ivory/60 text-sm mb-4">Site visits are by appointment only to ensure absolute privacy for ongoing events.</p>
                <div className="text-xs uppercase tracking-widest text-vivah-gold">Open 10am - 7pm Daily</div>
              </div>
            </div>

            {/* Booking Funnel */}
            <div className="lg:col-span-8">
              <div className="glassmorphism rounded-2xl p-8 md:p-12 relative overflow-hidden">
                {/* Progress Bar */}
                {step < FUNNEL_STEPS.length && (
                  <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                    <motion.div 
                      className="h-full bg-vivah-gold"
                      initial={{ width: 0 }}
                      animate={{ width: `${(step / (FUNNEL_STEPS.length - 1)) * 100}%` }}
                    />
                  </div>
                )}
                
                {step < FUNNEL_STEPS.length && (
                  <div className="flex items-center justify-between mb-12">
                    <div>
                      <div className="text-vivah-gold text-sm tracking-widest uppercase mb-2">Step {step + 1} of {FUNNEL_STEPS.length}</div>
                      <h3 className="text-3xl font-serif">{FUNNEL_STEPS[step]}</h3>
                    </div>
                    {step > 0 && (
                      <button onClick={prevStep} className="text-xs uppercase tracking-widest text-vivah-ivory/50 hover:text-vivah-ivory transition-colors">
                        Back
                      </button>
                    )}
                  </div>
                )}

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {renderStepContent()}
                  </motion.div>
                </AnimatePresence>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
