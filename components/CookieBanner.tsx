
import React, { useState, useEffect } from 'react';

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Comprobar si ya existe una preferencia guardada al cargar
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    // Permitir abrir el banner manualmente mediante un evento personalizado
    const handleOpenBanner = () => {
      setIsVisible(true);
    };

    window.addEventListener('open-cookie-banner', handleOpenBanner);
    return () => window.removeEventListener('open-cookie-banner', handleOpenBanner);
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-[100] p-4 md:p-6 animate-in slide-in-from-bottom duration-700">
      <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md border border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex-1 text-center md:text-left">
          <h4 className="text-slate-900 font-bold text-lg mb-2">Valoramos su privacidad</h4>
          <p className="text-slate-600 text-sm leading-relaxed">
            Utilizamos cookies propias y de terceros para mejorar su experiencia de navegación y analizar nuestro tráfico. 
            Al hacer clic en "Aceptar", consiente el uso de todas las cookies. Puede gestionar su preferencia aquí mismo.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 shrink-0">
          <button
            onClick={handleDecline}
            className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors"
          >
            Rechazar
          </button>
          <button
            onClick={handleAccept}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-black rounded-full shadow-lg shadow-blue-600/20 transition-all transform hover:scale-105 active:scale-95"
          >
            Aceptar todas
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
