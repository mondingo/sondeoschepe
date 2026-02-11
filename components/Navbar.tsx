
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  scrolled: boolean;
  onLogoClick?: () => void;
  isHome?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, onLogoClick, isHome = true }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: '¿Quiénes somos?', href: '#nosotros' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Elígenos', href: '#beneficios' },
    { name: 'Proyectos', href: '#proyectos' },
  ];

  const logoUrl = "https://github.com/mondingo/src/blob/main/chepe/logo.png?raw=true";

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onLogoClick) onLogoClick();
    setIsOpen(false);
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (!isHome) {
      if (onLogoClick) onLogoClick();
      // Pequeño delay para permitir que el componente home cargue antes de scrollear
      setTimeout(() => {
        const targetId = href.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
          const offset = 80;
          const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const targetId = href.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        const offset = 80;
        const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled || !isHome ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a 
              href="#inicio" 
              onClick={handleLogoClick}
              className="block transition-transform hover:scale-105"
            >
              <img 
                src={logoUrl} 
                alt="Sondeos Chepe" 
                className={`${scrolled || !isHome ? 'h-14' : 'h-20'} w-auto object-contain transition-all duration-300`}
              />
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`text-sm font-semibold hover:text-blue-500 transition-colors ${
                  scrolled || !isHome ? 'text-slate-600' : 'text-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={(e) => scrollToSection(e, '#contacto')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105"
            >
              Contáctanos
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={scrolled || !isHome ? 'text-slate-900' : 'text-white'}
              aria-label="Alternar menú"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-xl animate-in fade-in slide-in-from-top-4 duration-300 absolute w-full top-full left-0">
          <div className="px-4 pt-4 pb-6 space-y-2 border-t border-slate-100">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="block px-3 py-4 text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={(e) => scrollToSection(e, '#contacto')}
              className="block w-full text-center bg-blue-600 text-white px-4 py-4 rounded-lg font-bold mt-4 shadow-lg"
            >
              Solicitar Presupuesto
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
