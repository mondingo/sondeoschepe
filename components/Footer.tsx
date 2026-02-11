
import React from 'react';
import { CONTACT_INFO } from '../constants';

interface FooterProps {
  onCookiesClick?: () => void;
  onLegalClick?: () => void;
  onPrivacyClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onCookiesClick, onLegalClick, onPrivacyClick }) => {
  const currentYear = new Date().getFullYear();
  const logoUrl = "https://github.com/mondingo/src/blob/main/chepe/logo.png?raw=true";
  const tiktokUrl = "https://www.tiktok.com/@chepe8626?_r=1&_t=ZN-92obRK4pk86";

  const handleLinkClick = (callback?: () => void) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (callback) {
      callback();
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-28 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12 border-b border-slate-800 pb-12">
          <div className="col-span-1">
            <div className="flex items-center mb-6">
              <img 
                src={logoUrl} 
                alt="Logo Sondeos Chepe" 
                className="h-20 w-auto object-contain brightness-0 invert" 
              />
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Expertos en perforación y sondeos de pozos con más de 20 años de experiencia técnica por toda España.
            </p>
            <div className="flex space-x-4">
              <a 
                href={tiktokUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-black transition-colors"
                title="TikTok"
              >
                <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.09-1.47-.13-.09-.25-.19-.37-.29V15.3c-.07 4.9-4.87 8.8-9.76 8.16-3.8-.5-6.8-3.72-7.16-7.53-.51-5.38 3.98-9.98 9.35-9.42.11 0 .22.01.33.02v4.03c-2.42-.4-4.67 1.32-4.99 3.72-.34 2.51 1.64 4.96 4.15 4.99 2.53.03 4.67-1.99 4.67-4.5V0z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Servicios</h4>
            <ul className="space-y-4">
              <li>Perforación de Pozos</li>
              <li>Sondeos de Agua</li>
              <li>Legalizaciones</li>
              <li>Limpieza de Pozos</li>
              <li>Instalación de Bombas</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Oficina Central</h4>
            <p className="text-slate-400 mb-4">{CONTACT_INFO.address}</p>
            <p className="text-slate-400 mb-2">{CONTACT_INFO.phone}</p>
            <p className="text-slate-400">{CONTACT_INFO.email}</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-slate-500">
          <p>© {currentYear} Sondeos Chepe. Todos los derechos reservados.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <button 
              onClick={handleLinkClick(onLegalClick)} 
              className="hover:text-blue-400 transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              Aviso Legal
            </button>
            <button 
              onClick={handleLinkClick(onPrivacyClick)} 
              className="hover:text-blue-400 transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              Política de Privacidad
            </button>
            <button 
              onClick={handleLinkClick(onCookiesClick)} 
              className="hover:text-blue-400 transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
