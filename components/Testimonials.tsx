
import React from 'react';

const reviews = [
  {
    name: "Juliana Silva",
    role: "Empreendedora",
    text: "A Aura mudou completamente minha rotina matinal. Hoje me sinto muito mais centrada e produtiva.",
    image: "https://picsum.photos/id/64/100/100"
  },
  {
    name: "Mariana Costa",
    role: "Médica",
    text: "Encontrar um tempo para mim era impossível até eu descobrir as meditações rápidas da plataforma.",
    image: "https://picsum.photos/id/65/100/100"
  },
  {
    name: "Beatriz Lopes",
    role: "Mãe e Designer",
    text: "A comunidade é incrível. Sinto que finalmente encontrei pessoas que entendem meus desafios.",
    image: "https://picsum.photos/id/66/100/100"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <h2 className="text-4xl text-center mb-16 serif">O que dizem nossas flores</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((rev, i) => (
          <div key={i} className="bg-cream p-8 rounded-3xl relative">
            <div className="absolute -top-6 left-8">
              <img src={rev.image} alt={rev.name} className="w-12 h-12 rounded-full border-2 border-white shadow-md" />
            </div>
            <p className="text-gray-700 italic mb-6 mt-4 leading-relaxed">"{rev.text}"</p>
            <div>
              <p className="font-bold text-gray-900">{rev.name}</p>
              <p className="text-xs text-rose-gold uppercase tracking-widest">{rev.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
