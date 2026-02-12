'use client';

import { useCVData } from '@/shared/context/CVContext';
import { useLocale } from '@/shared/context/LocaleContext';

export const SummaryForm = () => {
  const { cvData, setSummary } = useCVData();
  const { t } = useLocale();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        {t.editor?.sections?.summary || 'Resumen Profesional'}
      </h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Resumen
        </label>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          Describe brevemente tu experiencia profesional, habilidades clave y objetivos.
        </p>
        <textarea
          value={cvData.summary || ''}
          onChange={(e) => setSummary(e.target.value)}
          rows={6}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          placeholder="Ej: Desarrollador Full Stack con 5 años de experiencia en la creación de aplicaciones web escalables..."
        />
        <div className="text-right text-xs text-gray-400 dark:text-gray-500 mt-1">
          {cvData.summary?.length || 0} caracteres
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">💡 Consejos</h3>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• Mantén el resumen entre 2-4 líneas (100-200 palabras)</li>
          <li>• Destaca tus habilidades y logros más relevantes</li>
          <li>• Sé específico sobre tu experiencia y especialización</li>
          <li>• Usa palabras clave relacionadas con tu industria</li>
        </ul>
      </div>
    </div>
  );
};
