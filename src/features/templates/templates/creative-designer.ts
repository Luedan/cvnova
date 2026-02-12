import { type CVTemplate } from '@/features/templates/types';

/**
 * Plantilla: Creative Designer
 * Diseño vibrante y creativo para profesionales creativos
 */
export const creativeDesignerTemplate: CVTemplate = {
  id: 'creative-designer',
  name: 'Creative Designer',
  category: 'creative',
  description: 'Diseño vibrante y moderno para diseñadores, artistas y profesionales creativos',
  thumbnail: '/templates/creative-designer.svg',
  isPremium: false,
  config: {
    colors: {
      primary: '#ec4899',
      secondary: '#8b5cf6',
      text: '#1f2937',
      background: '#ffffff',
      accent: '#f59e0b',
    },
    fonts: {
      heading: 'Poppins',
      body: 'Inter',
    },
    layout: 'single-column',
    sections: [
      { id: 'header', required: true, order: 0, visible: true },
      { id: 'summary', required: false, order: 1, visible: true },
      { id: 'projects', required: false, order: 2, visible: true },
      { id: 'experience', required: true, order: 3, visible: true },
      { id: 'skills', required: true, order: 4, visible: true },
      { id: 'education', required: true, order: 5, visible: true },
      { id: 'languages', required: false, order: 6, visible: true },
      { id: 'certifications', required: false, order: 7, visible: false },
    ],
  },
};
