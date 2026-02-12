'use client';

import { useState } from 'react';
import { useCVData } from '@/shared/context/CVContext';
import { type Skill } from '@/shared/types/cv';
import { Button } from '@/shared/components/Button';

export const SkillsForm = () => {
  const { cvData, updateSkills } = useCVData();
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (!newSkill.trim()) return;
    
    const skill: Skill = {
      id: Date.now().toString(),
      name: newSkill.trim(),
      level: 'intermediate',
    };
    updateSkills([...cvData.skills, skill]);
    setNewSkill('');
  };

  const deleteSkill = (id: string) => {
    updateSkills(cvData.skills.filter((skill) => skill.id !== id));
  };

  const updateSkill = (id: string, data: Partial<Skill>) => {
    const updated = cvData.skills.map((skill) =>
      skill.id === id ? { ...skill, ...data } : skill
    );
    updateSkills(updated);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Habilidades</h2>

      <div className="flex gap-2">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addSkill()}
          placeholder="Agregar habilidad (Ej: React, Python, Diseño UX...)"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <Button onClick={addSkill}>Agregar</Button>
      </div>

      {cvData.skills.length === 0 && (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-700/50 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
          <p className="text-gray-500 dark:text-gray-400">No has agregado habilidades</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-3">
        {cvData.skills.map((skill) => (
          <div
            key={skill.id}
            className="flex items-center justify-between bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg px-4 py-3"
          >
            <div className="flex-1">
              <input
                type="text"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                className="bg-transparent font-medium text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 w-full focus:outline-none"
              />
              <select
                value={skill.level || 'intermediate'}
                onChange={(e) =>
                  updateSkill(skill.id, {
                    level: e.target.value as Skill['level'],
                  })
                }
                className="text-xs text-gray-700 dark:text-gray-300 bg-transparent focus:outline-none mt-1"
              >
                <option value="beginner">Principiante</option>
                <option value="intermediate">Intermedio</option>
                <option value="advanced">Avanzado</option>
                <option value="expert">Experto</option>
              </select>
            </div>
            <button
              onClick={() => deleteSkill(skill.id)}
              className="ml-2 text-red-600 hover:text-red-700"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">💡 Consejos</h3>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• Incluye habilidades técnicas y blandas relevantes</li>
          <li>• Prioriza las habilidades más importantes en tu campo</li>
          <li>• Sé honesto sobre tu nivel de competencia</li>
        </ul>
      </div>
    </div>
  );
};
