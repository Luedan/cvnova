'use client';

import { useCVData } from '@/shared/context/CVContext';
import { type Experience } from '@/shared/types/cv';
import { Button } from '@/shared/components/Button';

export const ExperienceForm = () => {
  const { cvData, updateExperience } = useCVData();

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      isCurrent: false,
      description: '',
      achievements: [],
    };
    updateExperience([...cvData.experience, newExp]);
  };

  const addAchievement = (expId: string) => {
    const exp = cvData.experience.find((e) => e.id === expId);
    if (!exp) return;
    
    const achievements = exp.achievements || [];
    updateExp(expId, { achievements: [...achievements, ''] });
  };

  const updateAchievement = (expId: string, index: number, value: string) => {
    const exp = cvData.experience.find((e) => e.id === expId);
    if (!exp) return;
    
    const achievements = [...(exp.achievements || [])];
    achievements[index] = value;
    updateExp(expId, { achievements });
  };

  const deleteAchievement = (expId: string, index: number) => {
    const exp = cvData.experience.find((e) => e.id === expId);
    if (!exp) return;
    
    const achievements = exp.achievements?.filter((_, i) => i !== index) || [];
    updateExp(expId, { achievements });
  };

  const updateExp = (id: string, data: Partial<Experience>) => {
    const updated = cvData.experience.map((exp) =>
      exp.id === id ? { ...exp, ...data } : exp
    );
    updateExperience(updated);
  };

  const deleteExp = (id: string) => {
    updateExperience(cvData.experience.filter((exp) => exp.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Experiencia Laboral</h2>
        <Button onClick={addExperience} size="sm">
          + Agregar
        </Button>
      </div>

      {cvData.experience.length === 0 && (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-700/50 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
          <p className="text-gray-500 dark:text-gray-400 mb-4">No has agregado experiencia laboral</p>
          <Button onClick={addExperience}>Agregar Primera Experiencia</Button>
        </div>
      )}

      <div className="space-y-4">
        {cvData.experience.map((exp) => (
          <div key={exp.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <div className="space-y-3">
              <div className="grid md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={exp.position}
                  onChange={(e) => updateExp(exp.id, { position: e.target.value })}
                  placeholder="Cargo *"
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => updateExp(exp.id, { company: e.target.value })}
                  placeholder="Empresa *"
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-3">
                <input
                  type="month"
                  value={exp.startDate}
                  onChange={(e) => updateExp(exp.id, { startDate: e.target.value })}
                  placeholder="Inicio"
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <input
                  type="month"
                  value={exp.endDate || ''}
                  onChange={(e) => updateExp(exp.id, { endDate: e.target.value })}
                  placeholder="Fin"
                  disabled={exp.isCurrent}
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm disabled:bg-gray-100"
                />
                <label className="flex items-center gap-2 px-3 py-2">
                  <input
                    type="checkbox"
                    checked={exp.isCurrent}
                    onChange={(e) =>
                      updateExp(exp.id, { isCurrent: e.target.checked, endDate: undefined })
                    }
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Actual</span>
                </label>
              </div>

              <textarea
                value={exp.description}
                onChange={(e) => updateExp(exp.id, { description: e.target.value })}
                placeholder="Descripción de tus responsabilidades..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
              />

              {/* Logros/Achievements */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Logros y Resultados
                  </label>
                  <button
                    onClick={() => addAchievement(exp.id)}
                    className="text-blue-600 hover:text-blue-700 text-xs font-medium"
                  >
                    + Agregar Logro
                  </button>
                </div>
                
                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="space-y-2">
                    {exp.achievements.map((achievement, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          type="text"
                          value={achievement}
                          onChange={(e) => updateAchievement(exp.id, index, e.target.value)}
                          placeholder="Ej: Reducción del tiempo de carga en un 40%"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        />
                        <button
                          onClick={() => deleteAchievement(exp.id, index)}
                          className="px-3 py-2 text-red-600 hover:text-red-700 text-sm"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end pt-2 border-t border-gray-200 dark:border-gray-600">
                <button
                  onClick={() => deleteExp(exp.id)}
                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  Eliminar Experiencia
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
