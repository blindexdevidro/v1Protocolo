
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/453/1920/1080" 
          alt="Self care background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <span className="uppercase tracking-[0.3em] text-xs font-semibold text-rose-gold mb-4 block">Bem-vinda à sua jornada</span>
        <h1 className="text-5xl md:text-7xl font-light mb-6 text-gray-900 serif leading-tight">
          Cultive sua melhor <br />
          <span className="italic">versão interior</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Um espaço dedicado ao autocuidado, equilíbrio e bem-estar feminino. Descubra práticas que transformam sua rotina em rituais de paz.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a href="#planos" className="bg-rose-gold text-white px-10 py-4 rounded-full text-lg font-medium hover:shadow-lg transition-all hover-lift w-full md:w-auto">
            Explorar Planos
          </a>
          <a href="#sobre" className="border border-rose-gold text-rose-gold px-10 py-4 rounded-full text-lg font-medium hover:bg-rose-gold hover:text-white transition-all w-full md:w-auto">
            Saiba Mais
          </a>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7-7-7"></path></svg>
      </div>
    </div>
  );
};
