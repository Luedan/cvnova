'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAllTemplates } from '@/features/templates/registry';
import { TemplateCard } from '@/features/templates/components/TemplateCard';
import { Button } from '@/shared/components/Button';
import { APP_CONFIG } from '@/shared/constants/app';
import { useLocale } from '@/shared/context/LocaleContext';
import { useCVData } from '@/shared/context/CVContext';

export default function TemplatesPage() {
  const router = useRouter();
  const { t } = useLocale();
  const { setTemplateId, templateId: currentTemplateId } = useCVData();
  const [selectedTemplate, setSelectedTemplate] = useState<string>(currentTemplateId || 'modern-professional');
  const templates = getAllTemplates();

  const handleContinue = () => {
    setTemplateId(selectedTemplate);
    router.push('/editor');
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push('/')}
            className="flex items-center"
            aria-label={`Ir al inicio de ${APP_CONFIG.name}`}
          >
            <Image
              src="/logo-cvnova.svg"
              alt={`Logo de ${APP_CONFIG.name}`}
              width={180}
              height={52}
              className="h-10 w-auto"
              priority
            />
          </button>
          <Button variant="secondary" onClick={() => router.push('/')}>
            {t.cta.backHome || 'Volver'}
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t.templates?.title || 'Elige tu Plantilla'}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t.templates?.description ||
              'Selecciona la plantilla que mejor se adapte a tu perfil profesional'}
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              selected={selectedTemplate === template.id}
              onSelect={setSelectedTemplate}
            />
          ))}
        </div>

        {/* Continue Button - Sticky */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 shadow-2xl z-50 transition-all duration-300">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-7xl">
            <div className="hidden md:flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden border-2 border-blue-500">
                {templates.find(t => t.id === selectedTemplate)?.thumbnail && (
                  <img 
                    src={templates.find(t => t.id === selectedTemplate)?.thumbnail} 
                    alt="Template preview"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Plantilla seleccionada:</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {templates.find(t => t.id === selectedTemplate)?.name}
                </p>
              </div>
            </div>
            <Button 
              onClick={handleContinue} 
              size="lg"
              className="w-full md:w-auto shadow-lg text-lg px-12 py-4"
            >
              {t.cta.continue || 'Continuar con esta plantilla'} →
            </Button>
          </div>
        </div>

        {/* Info */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg
                  className="w-6 h-6 text-blue-600 dark:text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              {t.templates?.features?.customize || 'Personalizable'}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t.templates?.features?.customizeDesc || 'Ajusta colores, fuentes y secciones'}
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg
                className="w-6 h-6 text-purple-600 dark:text-purple-400"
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
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              {t.templates?.features?.pdf || 'Exporta a PDF'}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t.templates?.features?.pdfDesc || 'Descarga tu CV en formato PDF profesional'}
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg
                className="w-6 h-6 text-green-600 dark:text-green-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              {t.privacy.title || '100% Privado'}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t.templates?.features?.privacyDesc || 'Todo se procesa localmente en tu navegador'}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
