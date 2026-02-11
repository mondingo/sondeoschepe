
import React, { useEffect } from 'react';
import { ShieldCheck, Eye, Database, HeartHandshake } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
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
            <ShieldCheck className="text-blue-600 w-8 h-8" />
          </div>
          <h1 className="text-4xl font-black text-slate-900">Política de Privacidad</h1>
        </div>

        <div className="prose prose-blue max-w-none text-slate-600 space-y-8 text-lg leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <Eye className="w-5 h-5 mr-2 text-blue-500" />
              1. Protección de Datos de Carácter Personal
            </h2>
            <p>
              De conformidad con lo establecido en el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), Sondeos Chepe se compromete a adoptar las medidas técnicas y organizativas necesarias para garantizar la seguridad de los datos personales recogidos y evitar su alteración, pérdida o tratamiento no autorizado.
            </p>
          </section>

          <section className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <Database className="w-5 h-5 mr-2 text-blue-500" />
              2. Finalidad del Tratamiento
            </h2>
            <p className="mb-4 text-slate-700">Los datos personales que nos facilite a través del formulario de contacto o correo electrónico serán tratados para las siguientes finalidades:</p>
            <ul className="space-y-3 list-disc pl-6">
              <li>Gestionar y dar respuesta a las solicitudes de presupuesto o información técnica.</li>
              <li>Mantener la relación comercial y técnica establecida con los clientes.</li>
              <li>Cumplir con las obligaciones legales aplicables a nuestra actividad de perforación y sondeos.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <HeartHandshake className="w-5 h-5 mr-2 text-blue-500" />
              3. Derechos del Usuario
            </h2>
            <p>
              El usuario podrá ejercer en todo momento sus derechos de acceso, rectificación, supresión, limitación del tratamiento, portabilidad y oposición contactando con nosotros a través de <strong>info@sondeoschepe.es</strong>. Deberá acompañar su solicitud de una copia de su documento oficial de identidad.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Plazo de Conservación</h2>
            <p>
              Sus datos serán conservados durante el tiempo estrictamente necesario para cumplir con la finalidad para la que fueron recogidos y mientras existan obligaciones legales derivadas del servicio prestado.
            </p>
          </section>

          <section className="pt-8 border-t border-slate-100">
            <p className="text-sm italic">
              Esta política ha sido actualizada el {new Date().toLocaleDateString('es-ES')}.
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

export default PrivacyPolicy;
