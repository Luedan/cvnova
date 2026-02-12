'use client';

import { useState } from 'react';
import { useCVData } from '@/shared/context/CVContext';
import { type Language } from '@/shared/types/cv';
import { Button } from '@/shared/components/Button';

export const LanguagesForm = () => {
  const { cvData, updateLanguages } = useCVData();
  const [newLanguage, setNewLanguage] = useState('');
  const [newLevel, setNewLevel] = useState<Language['level']>('intermediate');

  const addLanguage = () => {
    if (!newLanguage.trim()) return;

    const language: Language = {
      id: Date.now().toString(),
      name: newLanguage.trim(),
      level: newLevel,
    };
    updateLanguages([...cvData.languages, language]);
    setNewLanguage('');
    setNewLevel('intermediate');
  };

  const deleteLanguage = (id: string) => {
    updateLanguages(cvData.languages.filter((lang) => lang.id !== id));
  };

  const updateLanguage = (id: string, data: Partial<Language>) => {
    const updated = cvData.languages.map((lang) =>
      lang.id === id ? { ...lang, ...data } : lang
    );
    updateLanguages(updated);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Idiomas</h2>

      <div className="flex gap-2">
        <input
          type="text"
          value={newLanguage}
          onChange={(e) => setNewLanguage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addLanguage()}
          placeholder="Nombre del idioma"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <select
          value={newLevel}
          onChange={(e) => setNewLevel(e.target.value as Language['level'])}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="basic">Básico</option>
          <option value="intermediate">Intermedio</option>
          <option value="advanced">Avanzado</option>
          <option value="native">Nativo</option>
        </select>
        <Button onClick={addLanguage}>Agregar</Button>
      </div>

      {cvData.languages.length === 0 && (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-700/50 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
          <p className="text-gray-500 dark:text-gray-400">No has agregado idiomas</p>
        </div>
      )}

      <div className="space-y-3">
        {cvData.languages.map((lang) => (
          <div
            key={lang.id}
            className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg px-4 py-3"
          >
            <div className="flex-1 grid grid-cols-2 gap-4">
              <input
                type="text"
                value={lang.name}
                onChange={(e) => updateLanguage(lang.id, { name: e.target.value })}
                className="bg-transparent font-medium text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none"
                placeholder="Idioma"
              />
              <select
                value={lang.level}
                onChange={(e) =>
                  updateLanguage(lang.id, { level: e.target.value as Language['level'] })
                }
                className="bg-transparent text-gray-800 dark:text-gray-200 focus:outline-none"
              >
                <option value="basic">Básico</option>
                <option value="intermediate">Intermedio</option>
                <option value="advanced">Avanzado</option>
                <option value="native">Nativo</option>
              </select>
            </div>
            <button
              onClick={() => deleteLanguage(lang.id)}
              className="ml-2 text-red-600 hover:text-red-700"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
