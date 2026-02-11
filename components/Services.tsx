
import React from 'react';
import { SERVICES, CONTACT_INFO } from '../constants';

const Services: React.FC = () => {
  const waUrl = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(CONTACT_INFO.whatsappMessage)}`;

  return (
    <section id="servicios" className="py-24 bg-slate-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">
            Especialistas
          </h2>
          <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Nuestros servicios
          </h3>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Ofrecemos servicios profesionales en pozos y sondeos, con un trabajo serio, 
            duradero y adaptado a cada necesidad técnica y geológica.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-blue-100 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <service.icon className="text-blue-600 w-9 h-9 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
          
          <div className="lg:col-span-1 flex items-center justify-center p-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl shadow-lg text-white text-center">
            <div className="flex flex-col items-center">
              <h4 className="text-2xl font-bold mb-4">¿Necesitas algo específico?</h4>
              <p className="mb-6 opacity-90">Realizamos trabajos a medida por toda España.</p>
              <a 
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors shadow-lg transform hover:scale-105 active:scale-95"
              >
                Consultar ahora
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
