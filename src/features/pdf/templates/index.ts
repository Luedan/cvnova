import { ModernProfessionalPDF } from './ModernProfessionalPDF';
import { CreativeDesignerPDF } from './CreativeDesignerPDF';
import { MinimalistPDF } from './MinimalistPDF';
import { TechModernPDF } from './TechModernPDF';

/**
 * Mapeo de template IDs a componentes PDF
 */
export const pdfTemplateMap = {
  'modern-professional': ModernProfessionalPDF,
  'creative-designer': CreativeDesignerPDF,
  'minimalist': MinimalistPDF,
  'tech-modern': TechModernPDF,
} as const;

/**
 * Obtiene el componente PDF para una plantilla
 */
export const getPDFTemplate = (templateId: string) => {
  return pdfTemplateMap[templateId as keyof typeof pdfTemplateMap] || ModernProfessionalPDF;
};
