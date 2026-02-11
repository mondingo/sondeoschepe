
import React from 'react';
import { FEATURES } from '../constants';

const WhyChooseUs: React.FC = () => {
  return (
    <section id="beneficios" className="py-24 bg-white overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">
            Valor Añadido
          </h2>
          <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
            ¿Por qué elegir Sondeos Chepe?
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
          {FEATURES.map((feature) => {
            const IconContent = feature.icon;
            const isImageUrl = typeof IconContent === 'string';

            return (
              <div key={feature.id} className="text-center group">
                <div className="inline-flex items-center justify-center w-36 h-36 bg-blue-50 text-blue-600 rounded-full mb-8 group-hover:scale-110 transition-transform duration-500 overflow-hidden shadow-sm group-hover:shadow-md">
                  {isImageUrl ? (
                    <img 
                      src={IconContent} 
                      alt={feature.title} 
                      className="w-24 h-24 object-contain" 
                    />
                  ) : (
                    <IconContent className="w-16 h-16" />
                  )}
                </div>
                <h4 className="text-2xl font-extrabold text-slate-900 mb-4">{feature.title}</h4>
                <p className="text-slate-600 leading-relaxed text-lg px-4">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
