
import React, { useEffect } from 'react';
import { Scale, FileText, Globe, UserCheck } from 'lucide-react';

interface LegalNoticeProps {
  onBack: () => void;
}

const LegalNotice: React.FC<LegalNoticeProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <button 
          onClick={onBack}
          className="mb-8 text-blue-600 font-bold flex items-center hover:text-blue-800 transition-colors"
        >
          <span className="mr-2">←</span> Volver al inicio
        </button>

        <div className="flex items-center space-x-4 mb-8">
          <div className="p-3 bg-blue-100 rounded-2xl">
            <Scale className="text-blue-600 w-8 h-8" />
          </div>
          <h1 className="text-4xl font-black text-slate-900">Aviso Legal</h1>
        </div>

        <div className="prose prose-blue max-w-none text-slate-600 space-y-8 text-lg leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-blue-500" />
              1. Información General
            </h2>
            <p>
              En cumplimiento con el deber de información dispuesto en la Ley 34/2002 de Servicios de la Sociedad de la Información y el Comercio Electrónico (LSSI-CE), se facilitan a continuación los siguientes datos de información general de este sitio web:
            </p>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mt-4 space-y-2">
              <p><strong>Titular:</strong> Sondeos Chepe</p>
              <p><strong>Domicilio:</strong> Las Navas, 94, 14800 Priego de Córdoba, Córdoba</p>
              <p><strong>Contacto:</strong> info@sondeoschepe.es</p>
              <p><strong>Teléfono:</strong> +34 608 680 645</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <UserCheck className="w-5 h-5 mr-2 text-blue-500" />
              2. Términos y Condiciones de Uso
            </h2>
            <p>
              El acceso, la navegación y uso del Sitio Web, confiere la condición de Usuario, por lo que se aceptan, desde que se inicia la navegación por el Sitio Web, todas las Condiciones aquí establecidas. El Usuario se compromete a hacer un uso lícito y correcto del sitio web, evitando cualquier acción que pueda dañar la imagen o los derechos de Sondeos Chepe.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <Globe className="w-5 h-5 mr-2 text-blue-500" />
              3. Propiedad Intelectual
            </h2>
            <p>
              Sondeos Chepe es titular de todos los derechos de propiedad intelectual e industrial del Sitio Web, así como de los elementos contenidos en el mismo (imágenes, logotipos, textos, marcas, etc.). Queda expresamente prohibida la reproducción, distribución o comunicación pública de la totalidad o parte de los contenidos de esta página web con fines comerciales en cualquier soporte sin la autorización de Sondeos Chepe.
            </p>
          </section>

          <section className="pt-8 border-t border-slate-100">
            <p className="text-sm italic">
              Última actualización: {new Date().toLocaleDateString('es-ES')}.
            </p>
          </section>
        </div>

        <div className="mt-12 flex justify-center">
          <button 
            onClick={onBack}
            className="px-10 py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-slate-800 transition-all shadow-xl"
          >
            Entendido, volver a la web
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalNotice;
