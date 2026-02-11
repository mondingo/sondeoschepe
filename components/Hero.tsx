
import React from 'react';

const Hero: React.FC = () => {
  const mainLogoUrl = "https://github.com/mondingo/src/blob/main/chepe/pozos%20chepe.png?raw=true";
  const bgDesktop = "https://github.com/mondingo/src/blob/main/chepe/bg-dktp.jpg?raw=true";
  const bgMobile = "https://github.com/mondingo/src/blob/main/chepe/bg-mb.jpg?raw=true";

  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900 scroll-mt-24">
      <div className="absolute inset-0 z-0">
        <img 
          src={bgDesktop} 
          alt="Sondeos Chepe Background Desktop" 
          className="hidden md:block w-full h-full object-cover opacity-50"
        />
        <img 
          src={bgMobile} 
          alt="Sondeos Chepe Background Mobile" 
          className="block md:hidden w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-transparent to-slate-900/70"></div>
        <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl flex flex-col items-center md:-translate-y-4 lg:-translate-y-8 transition-transform duration-700">
        <div className="mb-6 md:mb-8 animate-in fade-in zoom-in duration-1000">
          <img 
            src={mainLogoUrl} 
            alt="Sondeos Chepe Logo Principal" 
            className="w-full max-w-[280px] md:max-w-[420px] lg:max-w-[480px] mx-auto drop-shadow-[0_15px_35px_rgba(0,0,0,0.5)] transition-transform hover:scale-105 duration-700"
          />
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-white mt-2 md:mt-0 mb-6 lg:mb-8 leading-[1] uppercase tracking-tighter drop-shadow-2xl">
          <span className="block mb-2">TU AGUA,</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-200 text-glow">
            NUESTRA MISIÓN
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-blue-50 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-md">
          Más de 20 años de experiencia en perforaciones de pozos y sondeos. 
          Trabajamos por toda España con seriedad y tecnología punta para garantizar el recurso más vital.
        </p>
      </div>
    </section>
  );
};

export default Hero;
