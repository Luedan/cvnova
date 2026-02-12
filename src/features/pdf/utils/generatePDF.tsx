import { pdf } from '@react-pdf/renderer';
import { type CVData } from '@/shared/types/cv';
import { type TemplateColors } from '@/features/templates/types';
import { getPDFTemplate } from '@/features/pdf/templates';

/**
 * Genera un PDF basado en los datos del CV y la plantilla seleccionada
 */
export const generatePDF = async (
  templateId: string,
  data: CVData,
  customColors?: TemplateColors
): Promise<Blob> => {
  console.log('[generatePDF] TemplateId:', templateId);
  console.log('[generatePDF] Custom colors:', customColors);
  const PDFComponent = getPDFTemplate(templateId);
  const blob = await pdf(<PDFComponent data={data} customColors={customColors} />).toBlob();
  return blob;
};

/**
 * Descarga directamente el PDF generado
 */
export const downloadPDF = async (
  templateId: string,
  data: CVData,
  filename: string = 'cv.pdf',
  customColors?: TemplateColors
): Promise<void> => {
  try {
    const blob = await generatePDF(templateId, data, customColors);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading PDF:', error);
    throw error;
  }
};

/**
 * Genera una URL temporal del PDF para preview
 */
export const generatePDFPreviewURL = async (
  templateId: string,
  data: CVData,
  customColors?: TemplateColors
): Promise<string> => {
  const blob = await generatePDF(templateId, data, customColors);
  return URL.createObjectURL(blob);
};
