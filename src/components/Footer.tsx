import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

export function Footer() {
  return (
    <footer className="bg-vivah-darker border-t border-white/5 pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <span className="font-serif text-3xl tracking-[0.2em] font-light text-vivah-ivory uppercase">
                The Vivah
              </span>
            </Link>
            <p className="text-vivah-ivory/60 text-sm leading-relaxed max-w-sm">
              Crafting premium, timeless wedding experiences. Where luxury meets celebration, creating memories that last a lifetime.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-vivah-gold hover:border-vivah-gold hover:text-vivah-dark transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              {/* Add more socials if needed */}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif text-xl tracking-widest text-vivah-ivory uppercase">Halls</h4>
            <ul className="space-y-4 text-sm tracking-widest uppercase text-vivah-ivory/60 font-medium">
              <li><Link to="/elite" className="hover:text-vivah-gold transition-colors">Elite (Grand)</Link></li>
              <li><Link to="/enclave" className="hover:text-vivah-gold transition-colors">Enclave (Intimate)</Link></li>
              <li><Link to="/gallery" className="hover:text-vivah-gold transition-colors">Decor Gallery</Link></li>
              <li><Link to="/services" className="hover:text-vivah-gold transition-colors">Dining & Menu</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif text-xl tracking-widest text-vivah-ivory uppercase">Contact</h4>
            <ul className="space-y-4 text-sm text-vivah-ivory/60">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 shrink-0 text-vivah-gold" />
                <span>123 Luxury Avenue, Prestige Road,<br />Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 shrink-0 text-vivah-gold" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 shrink-0 text-vivah-gold" />
                <span>inquiries@thevivah.com</span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif text-xl tracking-widest text-vivah-ivory uppercase">Newsletter</h4>
            <p className="text-vivah-ivory/60 text-sm">Join to receive wedding decor inspirations and exclusive offers.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-transparent border-b border-white/20 py-3 pr-12 text-sm tracking-widest uppercase text-vivah-ivory focus:outline-none focus:border-vivah-gold transition-colors placeholder:text-vivah-ivory/30"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-vivah-gold hover:text-vivah-ivory transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs uppercase tracking-[0.2em] text-vivah-ivory/40">
            &copy; {new Date().getFullYear()} The Vivah. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-xs uppercase tracking-[0.1em] text-vivah-ivory/40">
            <Link to="/privacy" className="hover:text-vivah-gold transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-vivah-gold transition-colors">Terms</Link>
            <Link to="/sitemap" className="hover:text-vivah-gold transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
