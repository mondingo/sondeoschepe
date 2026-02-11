
// Fix: Import React to resolve 'Cannot find namespace React' errors on React.ElementType.
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType | string;
}

export interface ProjectImage {
  id: string;
  url: string;
  alt: string;
}
