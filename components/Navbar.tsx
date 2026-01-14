
import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold serif text-rose-gold">AURA</a>
        
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#home" className="text-sm font-medium hover:text-rose-gold transition-colors">Início</a>
          <a href="#servicos" className="text-sm font-medium hover:text-rose-gold transition-colors">Serviços</a>
          <a href="#sobre" className="text-sm font-medium hover:text-rose-gold transition-colors">Sobre</a>
          <a href="#planos" className="text-sm font-medium hover:text-rose-gold transition-colors">Planos</a>
          <a href="#contato" className="bg-rose-gold text-white px-6 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">Começar</a>
        </div>
        
        {/* Mobile simple menu button (not fully implemented for brevity) */}
        <button className="md:hidden text-gray-800">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </div>
    </nav>
  );
};
