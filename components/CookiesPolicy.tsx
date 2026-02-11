
import React, { useEffect } from 'react';
import { ShieldCheck, Cookie, Info, Lock } from 'lucide-react';

interface CookiesPolicyProps {
  onBack: () => void;
}

const CookiesPolicy: React.FC<CookiesPolicyProps> = ({ onBack }) => {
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
            <Cookie className="text-blue-600 w-8 h-8" />
          </div>
          <h1 className="text-4xl font-black text-slate-900">Política de Cookies</h1>
        </div>

        <div className="prose prose-blue max-w-none text-slate-600 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <Info className="w-5 h-5 mr-2 text-blue-500" />
              ¿Qué son las cookies?
            </h2>
            <p>
              Una cookie es un pequeño fichero de texto que se almacena en su navegador cuando visita casi cualquier página web. Su utilidad es que la web sea capaz de recordar su visita cuando vuelva a navegar por esa página. Las cookies suelen almacenar información de carácter técnico, preferencias personales, personalización de contenidos, estadísticas de uso, enlaces a redes sociales, acceso a cuentas de usuario, etc.
            </p>
          </section>

          <section className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <ShieldCheck className="w-5 h-5 mr-2 text-blue-500" />
              Cookies utilizadas en este sitio web
            </h2>
            <p className="mb-4">Siguiendo las directrices de la Agencia Española de Protección de Datos procedemos a detallar el uso de cookies que hace esta web con el fin de informarle con la máxima exactitud posible:</p>
            
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="font-bold text-slate-800 mr-2">• Cookies técnicas:</span> 
                Son aquéllas que permiten al usuario la navegación a través de una página web y la utilización de las diferentes opciones o servicios que en ella existan.
              </li>
              <li className="flex items-start">
                <span className="font-bold text-slate-800 mr-2">• Cookies de personalización:</span> 
                Permiten al usuario acceder al servicio con algunas características de carácter general predefinidas en función de una serie de criterios en el terminal del usuario (por ejemplo el idioma).
              </li>
              <li className="flex items-start">
                <span className="font-bold text-slate-800 mr-2">• Cookies de análisis:</span> 
                Son aquéllas que permiten al responsable de las mismas el seguimiento y análisis del comportamiento de los usuarios de los sitios web a los que están vinculadas.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <Lock className="w-5 h-5 mr-2 text-blue-500" />
              Desactivación o eliminación de cookies
            </h2>
            <p>
              En cualquier momento podrá ejercer su derecho de desactivación o eliminación de cookies de este sitio web. Estas acciones se realizan de forma diferente en función del navegador que esté usando. Puede bloquearlas o eliminarlas mediante la configuración de las opciones de su navegador:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Google Chrome</li>
              <li>Internet Explorer</li>
              <li>Mozilla Firefox</li>
              <li>Apple Safari</li>
            </ul>
          </section>

          <section className="pt-8 border-t border-slate-100">
            <p className="text-sm italic">
              Esta política de cookies ha sido actualizada por última vez el {new Date().toLocaleDateString('es-ES')}. Sondeos Chepe se reserva el derecho de modificar esta política para adaptarla a novedades legislativas.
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

export default CookiesPolicy;
