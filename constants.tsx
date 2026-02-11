
import React from 'react';
import { 
  Droplets, 
  Construction, 
  FileCheck, 
  ShieldCheck, 
  Settings, 
  Wrench, 
  Truck, 
  Leaf, 
  Gem 
} from 'lucide-react';
import { Service, Feature, ProjectImage } from './types';

export const SERVICES: Service[] = [
  {
    id: 'perforacion',
    title: 'Perforación de Pozos y Sondeos',
    description: 'Estudio previo y perforación con equipos profesionales de última generación.',
    icon: Droplets,
  },
  {
    id: 'entubado',
    title: 'Construcción y Entubado',
    description: 'Tubos de calidad, filtrado correcto y seguridad estructural garantizada.',
    icon: Construction,
  },
  {
    id: 'legalizacion',
    title: 'Legalización de Pozos',
    description: 'Nos ocupamos de todos los trámites y permisos para que todo esté en regla.',
    icon: FileCheck,
  },
  {
    id: 'mantenimiento',
    title: 'Limpieza y Mantenimiento',
    description: 'Recuperamos caudal, retiramos sedimentos y mejoramos pozos antiguos.',
    icon: Wrench,
  },
  {
    id: 'bombas',
    title: 'Instalación de Bombas',
    description: 'Montaje y reparación de sistemas de extracción para un funcionamiento óptimo.',
    icon: Settings,
  },
];

export const FEATURES: Feature[] = [
  {
    id: 'maquinaria',
    title: 'Maquinaria Avanzada',
    description: 'Usamos equipos de última generación para perforaciones precisas, rápidas y profundas, optimizando tiempos.',
    icon: 'https://github.com/mondingo/src/blob/main/chepe/maquinaria.png?raw=true',
  },
  {
    id: 'garantia',
    title: 'Garantía Total',
    description: 'Le garantizamos el caudal acordado y gestionamos íntegramente toda la documentación técnica.',
    icon: 'https://github.com/mondingo/src/blob/main/chepe/garantia.png?raw=true',
  },
  {
    id: 'sostenibilidad',
    title: 'Sostenibilidad',
    description: 'Diseñamos pozos con eficiencia energética, minimizando el impacto ambiental en cada proyecto.',
    icon: 'https://github.com/mondingo/src/blob/main/chepe/sostenibilidad.png?raw=true',
  },
];

export const PROJECTS: ProjectImage[] = [
  { id: '1', url: 'https://github.com/mondingo/src/blob/main/chepe/proyectos1.jpeg?raw=true', alt: 'Proyecto de perforación 1' },
  { id: '2', url: 'https://github.com/mondingo/src/blob/main/chepe/proyectos2.jpeg?raw=true', alt: 'Proyecto de perforación 2' },
  { id: '3', url: 'https://github.com/mondingo/src/blob/main/chepe/proyectos3.jpeg?raw=true', alt: 'Proyecto de perforación 3' },
  { id: '4', url: 'https://github.com/mondingo/src/blob/main/chepe/proyectos4.jpeg?raw=true', alt: 'Proyecto de perforación 4' },
  { id: '5', url: 'https://github.com/mondingo/src/blob/main/chepe/proyectos5.jpeg?raw=true', alt: 'Proyecto de perforación 5' },
  { id: '6', url: 'https://github.com/mondingo/src/blob/main/chepe/proyectos6.jpeg?raw=true', alt: 'Proyecto de perforación 6' },
];

export const CONTACT_INFO = {
  address: 'Las Navas, 94, 14800 Priego de Córdoba, Córdoba',
  phone: '+34 608 680 645',
  whatsapp: '34608680645',
  whatsappMessage: 'Hola, quiero más información sobre Sondeos Chepe',
  email: 'info@sondeoschepe.es',
  mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3161.432654316688!2d-4.2148154!3d37.545196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6d78886369165b%3A0xc39f8804797034b0!2sLas%20Navas%2C%2094%2C%2014800%20Priego%20de%20C%C3%B3rdoba%2C%20C%C3%B3rdoba!5e0!3m2!1ses!2ses!4v1715694382092!5m2!1ses!2ses'
};
