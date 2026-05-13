import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-vivah-dark text-vivah-ivory selection:bg-vivah-gold selection:text-vivah-dark relative overflow-x-hidden">
      {/* Gold Gradient Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-vivah-gold/10 to-transparent pointer-events-none mix-blend-screen" />
      <div className="absolute top-[40%] -left-20 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-vivah-gold/5 to-transparent pointer-events-none mix-blend-screen" />
      
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
