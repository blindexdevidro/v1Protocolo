
import React from 'react';

const featureItems = [
  {
    title: "Meditação Guiada",
    description: "Encontre clareza mental com nossas sessões exclusivas para mulheres modernas.",
    icon: "🧘‍♀️"
  },
  {
    title: "Nutrição Consciente",
    description: "Planos alimentares que respeitam seu ciclo e nutrem seu corpo de dentro para fora.",
    icon: "🍵"
  },
  {
    title: "Comunidade Aura",
    description: "Conecte-se com outras mulheres que compartilham os mesmos valores e desafios.",
    icon: "🌸"
  }
];

export const Features: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-4xl md:text-5xl mb-4 serif">Pilares do Bem-Estar</h2>
        <div className="w-20 h-1 bg-rose-gold mx-auto mb-6"></div>
        <p className="text-gray-600 italic">Uma abordagem holística para uma vida mais leve e significativa.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {featureItems.map((item, index) => (
          <div key={index} className="text-center group p-8 rounded-2xl bg-cream hover:bg-white transition-colors duration-300 border border-transparent hover:border-rose-gold/20">
            <div className="text-5xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110">
              {item.icon}
            </div>
            <h3 className="text-2xl mb-4 serif text-gray-800">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed font-light">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
