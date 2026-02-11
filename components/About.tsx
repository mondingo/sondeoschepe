
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    'Maquinaria especializada propia',
    'Gestión integral: desde el estudio hasta la puesta en marcha',
    'Atención en toda la península ibérica',
    'Seriedad y compromiso en cada perforación'
  ];

  // Imagen proporcionada por el usuario
  const aboutImageUrl = "https://github.com/mondingo/src/blob/main/chepe/quienes-somos.jpg?raw=true";

  return (
    <section id="nosotros" className="py-24 bg-white overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Usamos items-center para que si el texto es más alto, la imagen quede centrada verticalmente */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* LADO IZQUIERDO: IMAGEN */}
          <div className="relative order-2 md:order-1">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-50 rounded-full -z-10 blur-3xl opacity-60"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-100 rounded-full -z-10 blur-3xl opacity-40"></div>
            
            {/* Contenedor de la imagen con aspect-square para respetar su formato original */}
            <div className="relative group">
              <div className="overflow-hidden rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-8 border-white transition-transform duration-700 hover:scale-[1.02]">
                <img 
                  src={aboutImageUrl} 
                  alt="Sobre Sondeos Chepe" 
                  className="w-full aspect-square object-cover"
                />
              </div>
              
              {/* Badge de experiencia ajustado: menos padding, mismo tamaño de letra */}
              <div className="absolute -bottom-6 -right-6 md:right-4 bg-blue-600 p-4 md:p-5 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 text-center min-w-[150px] md:min-w-[170px]">
                <p className="text-4xl md:text-5xl font-black text-white leading-none">+20</p>
                <p className="text-blue-100 font-bold text-xs md:text-sm uppercase tracking-wider mt-1 md:mt-2">años de éxito</p>
              </div>
            </div>
          </div>

          {/* LADO DERECHO: TEXTO */}
          <div className="order-1 md:order-2 space-y-8">
            <div>
              <h2 className="text-blue-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">
                Trayectoria Profesional
              </h2>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                ¿Quiénes somos?
              </h3>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p className="font-medium text-slate-800">
                  En Pozos y Sondeos Chepe somos una empresa familiar con más de 20 años de experiencia en perforación y construcción de pozos.
                </p>
                <p>
                  Trabajamos con seriedad, maquinaria especializada y un conocimiento del terreno que solo da el oficio tras décadas de trabajo de campo.
                </p>
                <p>
                  Ofrecemos una gestión completa: <strong>estudio previo, perforación, entubado, legalización y puesta en marcha</strong>. No dejamos nada al azar.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <ul className="grid grid-cols-1 gap-4">
                {highlights.map((item, index) => (
                  <li key={index} className="flex items-start space-x-4 group">
                    <div className="mt-1 bg-blue-50 p-1 rounded-full group-hover:bg-blue-600 transition-colors">
                      <CheckCircle2 className="text-blue-600 w-5 h-5 group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-slate-700 font-semibold group-hover:text-blue-700 transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
