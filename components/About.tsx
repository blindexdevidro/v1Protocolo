
import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2">
          <div className="relative">
            <img 
              src="https://picsum.photos/id/648/800/1000" 
              alt="Woman relaxing" 
              className="rounded-t-[100px] rounded-b-[20px] shadow-2xl w-full h-[600px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-rose-gold text-white p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-3xl font-bold serif">10k+</p>
              <p className="text-sm font-light uppercase tracking-widest">Mulheres Transformadas</p>
            </div>
          </div>
        </div>
        
        <div className="w-full md:w-1/2">
          <span className="text-rose-gold font-semibold tracking-widest uppercase text-xs mb-4 block">Nossa História</span>
          <h2 className="text-4xl md:text-5xl mb-8 serif leading-tight">Criado por mulheres, para mulheres.</h2>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed font-light">
            A Aura nasceu da necessidade de encontrar um refúgio em meio ao caos do dia a dia. Acreditamos que o autocuidado não é um luxo, mas uma necessidade fundamental para florescer.
          </p>
          <p className="text-gray-700 text-lg mb-8 leading-relaxed font-light">
            Nossa missão é fornecer as ferramentas e o suporte necessários para que cada mulher possa redescobrir sua força e serenidade.
          </p>
          <ul className="space-y-4 mb-10">
            {['Práticas validadas por especialistas', 'Suporte 24/7 de nossa comunidade', 'Conteúdo exclusivo e personalizado'].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-800">
                <svg className="w-5 h-5 text-rose-gold" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                {feature}
              </li>
            ))}
          </ul>
          <button className="text-rose-gold font-semibold flex items-center gap-2 group">
            Conheça nossa fundadora
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
};
