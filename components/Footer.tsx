import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div className="max-w-xs">
            <h2 className="text-3xl font-bold serif text-rose-gold mb-6">AURA</h2>
            <p className="text-gray-500 leading-relaxed font-light mb-8">
              Semeando paz e colhendo equilíbrio na vida de milhares de mulheres.
            </p>
            <div className="flex gap-4">
              {['instagram', 'pinterest', 'facebook'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-rose-gold hover:bg-rose-gold hover:text-white transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current mask-social-icon opacity-80"></div>
                </a>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 flex-grow md:pl-12">
            <div>
              <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Navegação</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-rose-gold transition-colors">Home</a></li>
                <li><a href="#servicos" className="hover:text-rose-gold transition-colors">Serviços</a></li>
                <li><a href="#sobre" className="hover:text-rose-gold transition-colors">Sobre</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Suporte</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-rose-gold transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-rose-gold transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-rose-gold transition-colors">Privacidade</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Newsletter</h4>
              <p className="text-xs text-gray-500 mb-4">Receba pílulas de bem-estar no seu e-mail.</p>
              <div className="flex bg-cream p-1 rounded-full">
                <input type="email" placeholder="Seu e-mail" className="bg-transparent pl-4 pr-2 py-2 text-sm focus:outline-none flex-grow" />
                <button className="bg-rose-gold text-white px-4 py-2 rounded-full text-xs font-bold hover:opacity-90 transition-opacity">OK</button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-50 pt-10 text-center">
          <p className="text-gray-400 text-xs">© 2026 Aura Wellness Lifestyle. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};