import { modernProfessionalTemplate } from './templates/modern-professional';
import { creativeDesignerTemplate } from './templates/creative-designer';
import { minimalistTemplate } from './templates/minimalist';
import { techModernTemplate } from './templates/tech-modern';
import { type CVTemplate } from './types';

/**
 * Registry de todas las plantillas disponibles
 */
export const templateRegistry = {
  'modern-professional': modernProfessionalTemplate,
  'creative-designer': creativeDesignerTemplate,
  'minimalist': minimalistTemplate,
  'tech-modern': techModernTemplate,
} as const;

export type TemplateId = keyof typeof templateRegistry;

/**
 * Obtiene una plantilla por su ID
 */
export const getTemplate = (id: TemplateId): CVTemplate => {
  return templateRegistry[id];
};

/**
 * Obtiene todas las plantillas disponibles
 */
export const getAllTemplates = (): CVTemplate[] => {
  return Object.values(templateRegistry);
};

/**
 * Obtiene plantillas por categoría
 */
export const getTemplatesByCategory = (
  category: CVTemplate['category']
): CVTemplate[] => {
  return getAllTemplates().filter((template) => template.category === category);
};

/**
 * Obtiene solo plantillas gratuitas
 */
export const getFreeTemplates = (): CVTemplate[] => {
  return getAllTemplates().filter((template) => !template.isPremium);
};

/**
 * Obtiene solo plantillas premium
 */
export const getPremiumTemplates = (): CVTemplate[] => {
  return getAllTemplates().filter((template) => template.isPremium);
};
