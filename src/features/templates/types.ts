import { type TemplateCategory, type TemplateLayout } from '@/shared/types/cv';

/**
 * Configuración de color de una plantilla
 */
export interface TemplateColors {
  primary: string;
  secondary: string;
  text: string;
  background: string;
  accent?: string;
}

/**
 * Configuración de fuentes de una plantilla
 */
export interface TemplateFonts {
  heading: string;
  body: string;
}

/**
 * Configuración de una sección en la plantilla
 */
export interface SectionConfig {
  id: string;
  required: boolean;
  order: number;
  visible?: boolean;
}

/**
 * Configuración completa de una plantilla
 */
export interface TemplateConfig {
  colors: TemplateColors;
  fonts: TemplateFonts;
  layout: TemplateLayout;
  sections: SectionConfig[];
}

/**
 * Definición completa de una plantilla de CV
 */
export interface CVTemplate {
  id: string;
  name: string;
  category: TemplateCategory;
  description: string;
  thumbnail: string;
  isPremium: boolean;
  config: TemplateConfig;
}

/**
 * Props para componentes de plantilla PDF
 */
export interface TemplatePDFProps {
  data: import('@/shared/types/cv').CVData;
  customColors?: TemplateColors;
}
