import { type CVTemplate } from '@/features/templates/types';

/**
 * Plantilla: Modern Professional
 * Diseño limpio y profesional para sectores corporativos
 */
export const modernProfessionalTemplate: CVTemplate = {
  id: 'modern-professional',
  name: 'Modern Professional',
  category: 'professional',
  description: 'Diseño limpio y profesional ideal para sectores corporativos y tecnológicos',
  thumbnail: '/templates/modern-professional.svg',
  isPremium: false,
  config: {
    colors: {
      primary: '#2563eb',
      secondary: '#64748b',
      text: '#1e293b',
      background: '#ffffff',
      accent: '#3b82f6',
    },
    fonts: {
      heading: 'Inter',
      body: 'Inter',
    },
    layout: 'two-column',
    sections: [
      { id: 'header', required: true, order: 0, visible: true },
      { id: 'summary', required: false, order: 1, visible: true },
      { id: 'experience', required: true, order: 2, visible: true },
      { id: 'education', required: true, order: 3, visible: true },
      { id: 'skills', required: true, order: 4, visible: true },
      { id: 'languages', required: false, order: 5, visible: true },
      { id: 'certifications', required: false, order: 6, visible: true },
      { id: 'projects', required: false, order: 7, visible: false },
    ],
  },
};
