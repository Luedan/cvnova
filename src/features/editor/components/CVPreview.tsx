'use client';

import { useState, useEffect } from 'react';
import { useCVData } from '@/shared/context/CVContext';
import { getTemplate } from '@/features/templates/registry';
import { generatePDFPreviewURL } from '@/features/pdf/utils/generatePDF';

export const CVPreview = () => {
  const { cvData, templateId, getCurrentColors, customColors } = useCVData();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const template = getTemplate(templateId as 'modern-professional' | 'creative-designer' | 'minimalist' | 'tech-modern');

  useEffect(() => {
    let isMounted = true;

    const generatePreview = async () => {
      setIsGenerating(true);
      try {
        const colors = getCurrentColors();
        const url = await generatePDFPreviewURL(templateId, cvData, colors);
        if (isMounted) {
          // Liberar URL anterior
          if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
          }
          setPreviewUrl(url);
        }
      } catch (error) {
        console.error('Error generando preview:', error);
      } finally {
        if (isMounted) {
          setIsGenerating(false);
        }
      }
    };

    // Debounce: esperar 500ms después del último cambio
    const timeoutId = setTimeout(generatePreview, 500);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cvData, templateId, customColors]);

  // Limpiar URL al desmontar
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
      <div className="bg-linear-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 px-4 py-3">
        <h3 className="text-white font-semibold">Vista Previa</h3>
        <p className="text-blue-100 text-sm">Plantilla: {template.name}</p>
      </div>

      <div className="relative bg-gray-100 dark:bg-gray-700" style={{ minHeight: '600px' }}>
        {isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-800 bg-opacity-90 dark:bg-opacity-90 z-10">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400 mx-auto mb-2"></div>
              <p className="text-gray-600 dark:text-gray-300">Generando preview...</p>
            </div>
          </div>
        )}

        {previewUrl ? (
          <iframe
            src={`${previewUrl}#toolbar=0&navpanes=0&scrollbar=0`}
            className="w-full h-200 border-0"
            title="CV Preview"
          />
        ) : (
          <div className="flex items-center justify-center h-150">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <svg
                className="w-16 h-16 mx-auto mb-4 text-gray-400 dark:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p>Completa tu información para ver el preview</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
