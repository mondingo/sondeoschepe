
import React, { useState } from 'react';
import { Mail, Phone, Send, Loader2, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = encodeURIComponent(`Solicitud de Presupuesto: ${formData.name}`);
    const body = encodeURIComponent(
      `Hola Sondeos Chepe,\n\n` +
      `He recibido una nueva solicitud de contacto a través de la web:\n\n` +
      `------------------------------------------\n` +
      `DATOS DEL CLIENTE:\n` +
      `------------------------------------------\n` +
      `Nombre: ${formData.name}\n` +
      `Teléfono: ${formData.phone}\n` +
      `Email: ${formData.email}\n\n` +
      `------------------------------------------\n` +
      `DETALLES DEL PROYECTO:\n` +
      `------------------------------------------\n` +
      `${formData.project}\n\n` +
      `------------------------------------------`
    );

    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  const contactImage = "https://github.com/mondingo/src/blob/main/chepe/contactus.jpeg?raw=true";

  return (
    <section id="contacto" className="pt-24 bg-white overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título y Encabezado Superior (Fuera de la cuadrícula) */}
        <div className="mb-12">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-3">
            ¿Hablamos?
          </h2>
          <h3 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
            Contáctanos hoy mismo
          </h3>
          <p className="mt-4 text-slate-500 text-lg max-w-2xl">
            Estamos listos para asesorarle en su proyecto de perforación en cualquier punto de España.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-20">
          
          {/* LADO IZQUIERDO: IMAGEN (Tamaño más contenido) */}
          <div className="flex justify-center lg:justify-start">
            <div className="overflow-hidden rounded-3xl shadow-xl border border-slate-100 bg-slate-50 max-w-md w-full">
              <img 
                src={contactImage} 
                alt="Instalaciones Sondeos Chepe" 
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* LADO DERECHO: INFORMACIÓN Y FORMULARIO */}
          <div className="flex flex-col space-y-8">
            
            {/* Información de contacto básica */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-1">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-200">
                  <Phone className="text-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Llámanos</h4>
                  <p className="text-slate-600 font-semibold text-sm">{CONTACT_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-1">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-200">
                  <Mail className="text-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Email</h4>
                  <p className="text-slate-600 font-semibold text-sm truncate">{CONTACT_INFO.email}</p>
                </div>
              </div>
            </div>

            {/* Formulario */}
            <div className="bg-white p-6 lg:p-8 rounded-3xl border border-slate-200 shadow-xl relative">
              {submitted ? (
                <div className="text-center py-10 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send size={32} />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-3">¡Listo para enviar!</h4>
                  <p className="text-slate-600">Se ha abierto su cliente de correo. Por favor, haga clic en "Enviar".</p>
                  <button 
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', email: '', project: '' });
                    }}
                    className="mt-8 px-8 py-2.5 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Nombre Completo</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        placeholder="Su nombre"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Teléfono</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        placeholder="Su teléfono"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Correo Electrónico</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="correo@ejemplo.com"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Su consulta</label>
                    <textarea 
                      name="project"
                      value={formData.project}
                      onChange={handleChange}
                      rows={4}
                      required
                      placeholder="Cuéntenos qué necesita (tipo de pozo, ubicación, profundidad...)"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold text-lg shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center space-x-3 disabled:opacity-70 active:scale-[0.98] mt-2"
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <>
                        <span>Solicitar información</span>
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* MAPA */}
      <div className="mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
            <div className="inline-flex items-center space-x-3 mb-2">
                <MapPin className="text-blue-600" />
                <h4 className="text-2xl font-black text-slate-900">Ubicación y Sede</h4>
            </div>
            <p className="text-slate-500">Estamos en Priego de Córdoba, operando en toda España</p>
        </div>
        <div className="w-full h-[450px] bg-slate-100 border-t border-slate-200">
            <iframe 
            src={CONTACT_INFO.mapsUrl}
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
            title="Nuestra ubicación"
            className="grayscale hover:grayscale-0 transition-all duration-700"
            ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
