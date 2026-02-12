import { type CVTemplate } from '@/features/templates/types';

/**
 * Plantilla: Minimalist
 * Diseño minimalista y elegante
 */
export const minimalistTemplate: CVTemplate = {
  id: 'minimalist',
  name: 'Minimalist',
  category: 'minimalist',
  description: 'Diseño minimalista y elegante que destaca tu contenido sin distracciones',
  thumbnail: '/templates/minimalist.svg',
  isPremium: false,
  config: {
    colors: {
      primary: '#000000',
      secondary: '#6b7280',
      text: '#111827',
      background: '#ffffff',
      accent: '#374151',
    },
    fonts: {
      heading: 'Helvetica',
      body: 'Helvetica',
    },
    layout: 'single-column',
    sections: [
      { id: 'header', required: true, order: 0, visible: true },
      { id: 'summary', required: false, order: 1, visible: true },
      { id: 'experience', required: true, order: 2, visible: true },
      { id: 'education', required: true, order: 3, visible: true },
      { id: 'skills', required: true, order: 4, visible: true },
      { id: 'languages', required: false, order: 5, visible: true },
      { id: 'certifications', required: false, order: 6, visible: false },
      { id: 'projects', required: false, order: 7, visible: false },
    ],
  },
};
