import { type CVTemplate } from '@/features/templates/types';

/**
 * Plantilla: Tech Modern
 * Diseño moderno para profesionales de tecnología
 */
export const techModernTemplate: CVTemplate = {
  id: 'tech-modern',
  name: 'Tech Modern',
  category: 'modern',
  description: 'Diseño moderno con toques tecnológicos para desarrolladores e ingenieros',
  thumbnail: '/templates/tech-modern.svg',
  isPremium: false,
  config: {
    colors: {
      primary: '#10b981',
      secondary: '#059669',
      text: '#111827',
      background: '#f9fafb',
      accent: '#34d399',
    },
    fonts: {
      heading: 'Roboto',
      body: 'Roboto',
    },
    layout: 'two-column',
    sections: [
      { id: 'header', required: true, order: 0, visible: true },
      { id: 'summary', required: false, order: 1, visible: true },
      { id: 'skills', required: true, order: 2, visible: true },
      { id: 'experience', required: true, order: 3, visible: true },
      { id: 'projects', required: false, order: 4, visible: true },
      { id: 'education', required: true, order: 5, visible: true },
      { id: 'certifications', required: false, order: 6, visible: true },
      { id: 'languages', required: false, order: 7, visible: true },
    ],
  },
};
