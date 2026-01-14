
import React from 'react';

export const Pricing: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl mb-4 serif">Escolha seu ritual</h2>
        <p className="text-gray-600 font-light">Opções flexíveis para se adaptar ao seu estilo de vida.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Basic */}
        <div className="bg-white p-10 rounded-3xl border border-gray-100 hover:shadow-xl transition-all hover-lift flex flex-col">
          <h3 className="text-2xl mb-2 serif">Essencial</h3>
          <p className="text-gray-500 text-sm mb-6">Para quem está começando</p>
          <div className="mb-8">
            <span className="text-4xl font-bold serif">R$ 29</span>
            <span className="text-gray-400">/mês</span>
          </div>
          <ul className="space-y-4 mb-10 flex-grow">
            {['Acesso a 50+ Meditações', 'Newsletter Semanal', 'Comunidade Básica'].map((item, i) => (
              <li key={i} className="text-gray-600 text-sm flex items-center gap-2">
                <span className="text-rose-gold">•</span> {item}
              </li>
            ))}
          </ul>
          <button className="w-full py-4 border border-rose-gold text-rose-gold rounded-full font-medium hover:bg-rose-gold hover:text-white transition-all">Começar Agora</button>
        </div>

        {/* Popular */}
        <div className="bg-white p-10 rounded-3xl border-2 border-rose-gold shadow-2xl relative transform scale-105 z-10 flex flex-col">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-rose-gold text-white text-[10px] uppercase tracking-[0.2em] px-4 py-1 rounded-full font-bold">Mais Popular</div>
          <h3 className="text-2xl mb-2 serif">Aura Plus</h3>
          <p className="text-gray-500 text-sm mb-6">Experiência completa</p>
          <div className="mb-8">
            <span className="text-4xl font-bold serif">R$ 59</span>
            <span className="text-gray-400">/mês</span>
          </div>
          <ul className="space-y-4 mb-10 flex-grow">
            {['Meditações Ilimitadas', 'Planos de Nutrição', 'Aulas de Yoga ao Vivo', 'Suporte Prioritário'].map((item, i) => (
              <li key={i} className="text-gray-700 text-sm flex items-center gap-2 font-medium">
                <span className="text-rose-gold">•</span> {item}
              </li>
            ))}
          </ul>
          <button className="w-full py-4 bg-rose-gold text-white rounded-full font-medium hover:opacity-90 transition-all shadow-lg shadow-rose-gold/30">Assinar Agora</button>
        </div>

        {/* Premium */}
        <div className="bg-white p-10 rounded-3xl border border-gray-100 hover:shadow-xl transition-all hover-lift flex flex-col">
          <h3 className="text-2xl mb-2 serif">Anual</h3>
          <p className="text-gray-500 text-sm mb-6">Compromisso com você</p>
          <div className="mb-8">
            <span className="text-4xl font-bold serif">R$ 490</span>
            <span className="text-gray-400">/ano</span>
          </div>
          <ul className="space-y-4 mb-10 flex-grow">
            {['Todos os recursos Plus', 'Dois meses grátis', 'Workshop Presencial (1x)', 'Kit Boas-Vindas'].map((item, i) => (
              <li key={i} className="text-gray-600 text-sm flex items-center gap-2">
                <span className="text-rose-gold">•</span> {item}
              </li>
            ))}
          </ul>
          <button className="w-full py-4 border border-rose-gold text-rose-gold rounded-full font-medium hover:bg-rose-gold hover:text-white transition-all">Ver Detalhes</button>
        </div>
      </div>
    </div>
  );
};
