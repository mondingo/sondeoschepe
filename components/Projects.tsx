
import React from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="proyectos" className="py-24 bg-slate-900 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-4">
            Galería
          </h2>
          <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
            Nuestros Proyectos
          </h3>
          <p className="text-blue-100/70 max-w-2xl mx-auto text-lg">
            Le mostramos algunos de nuestra maquinaria y proyectos más recientes realizados con éxito en diferentes terrenos
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer shadow-2xl"
            >
              <img 
                src={project.url} 
                alt={project.alt} 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
              />
              {/* Se ha eliminado el overlay con el título por petición del usuario */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
