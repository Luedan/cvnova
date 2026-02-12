'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCVData } from '@/shared/context/CVContext';
import { useLocale } from '@/shared/context/LocaleContext';
import { Button } from '@/shared/components/Button';
import { APP_CONFIG } from '@/shared/constants/app';
import { PersonalInfoForm } from '@/features/editor/components/PersonalInfoForm';
import { SummaryForm } from '@/features/editor/components/SummaryForm';
import { ExperienceForm } from '@/features/editor/components/ExperienceForm';
import { EducationForm } from '@/features/editor/components/EducationForm';
import { SkillsForm } from '@/features/editor/components/SkillsForm';
import { LanguagesForm } from '@/features/editor/components/LanguagesForm';
import { CVPreview } from '@/features/editor/components/CVPreview';
import { ColorCustomizer } from '@/features/editor/components/ColorCustomizer';
import { downloadPDF } from '@/features/pdf/utils/generatePDF';

type Section = 'personal' | 'summary' | 'experience' | 'education' | 'skills' | 'languages' | 'certifications' | 'projects';

export default function EditorPage() {
  const router = useRouter();
  const { t } = useLocale();
  const { cvData, templateId, getCurrentColors } = useCVData();
  const [activeSection, setActiveSection] = useState<Section>('personal');
  const [isDownloading, setIsDownloading] = useState(false);

  const sections: { id: Section; label: string; icon: string }[] = [
    { id: 'personal', label: t.editor?.sections?.personal || 'Información Personal', icon: '👤' },
    { id: 'summary', label: t.editor?.sections?.summary || 'Resumen', icon: '📝' },
    { id: 'experience', label: t.editor?.sections?.experience || 'Experiencia', icon: '💼' },
    { id: 'education', label: t.editor?.sections?.education || 'Educación', icon: '🎓' },
    { id: 'skills', label: t.editor?.sections?.skills || 'Habilidades', icon: '⚡' },
    { id: 'languages', label: t.editor?.sections?.languages || 'Idiomas', icon: '🌍' },
  ];

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      const filename = `CV_${cvData.personalInfo.firstName}_${cvData.personalInfo.lastName}.pdf`;
      const colors = getCurrentColors();
      console.log('[Download] Colors being used:', colors);
      console.log('[Download] TemplateId:', templateId);
      await downloadPDF(templateId, cvData, filename, colors);
    } catch (error) {
      console.error('Error descargando PDF:', error);
      alert('Error al generar el PDF. Por favor, intenta de nuevo.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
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
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={() => router.push('/templates')}>
                {t.editor?.changeTemplate || 'Cambiar Plantilla'}
              </Button>
              <Button onClick={handleDownloadPDF} loading={isDownloading}>
                {isDownloading ? t.editor?.downloading || 'Descargando...' : t.editor?.download || 'Descargar PDF'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Editor Panel */}
          <div className="space-y-6">
            {/* Section Tabs */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      activeSection === section.id
                        ? 'bg-blue-600 dark:bg-blue-500 text-white shadow-md'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    <span className="mr-2">{section.icon}</span>
                    {section.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Content */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              {activeSection === 'personal' && <PersonalInfoForm />}
              {activeSection === 'summary' && <SummaryForm />}
              {activeSection === 'experience' && <ExperienceForm />}
              {activeSection === 'education' && <EducationForm />}
              {activeSection === 'skills' && <SkillsForm />}
              {activeSection === 'languages' && <LanguagesForm />}
            </div>

            {/* Color Customizer */}
            <ColorCustomizer />

            {/* Auto-save indicator */}
            <div className="text-center text-sm text-gray-500 dark:text-gray-400">
              💾 {t.editor?.autoSave || 'Guardado automático cada segundo'}
            </div>
          </div>

          {/* Preview Panel */}
          <div className="lg:sticky lg:top-24 h-fit">
            <CVPreview />
          </div>
        </div>
      </div>
    </div>
  );
}
