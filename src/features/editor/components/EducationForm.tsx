'use client';

import { useCVData } from '@/shared/context/CVContext';
import { type Education } from '@/shared/types/cv';
import { Button } from '@/shared/components/Button';

export const EducationForm = () => {
  const { cvData, updateEducation } = useCVData();

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      isCurrent: false,
    };
    updateEducation([...cvData.education, newEdu]);
  };

  const updateEdu = (id: string, data: Partial<Education>) => {
    const updated = cvData.education.map((edu) =>
      edu.id === id ? { ...edu, ...data } : edu
    );
    updateEducation(updated);
  };

  const deleteEdu = (id: string) => {
    updateEducation(cvData.education.filter((edu) => edu.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Educación</h2>
        <Button onClick={addEducation} size="sm">
          + Agregar
        </Button>
      </div>

      {cvData.education.length === 0 && (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-700/50 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
          <p className="text-gray-500 dark:text-gray-400 mb-4">No has agregado estudios</p>
          <Button onClick={addEducation}>Agregar Primera Educación</Button>
        </div>
      )}

      <div className="space-y-4">
        {cvData.education.map((edu) => (
          <div key={edu.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <div className="space-y-3">
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => updateEdu(edu.id, { institution: e.target.value })}
                placeholder="Institución *"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />

              <div className="grid md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => updateEdu(edu.id, { degree: e.target.value })}
                  placeholder="Título (Ej: Licenciatura, Máster) *"
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <input
                  type="text"
                  value={edu.field}
                  onChange={(e) => updateEdu(edu.id, { field: e.target.value })}
                  placeholder="Campo de Estudio *"
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-3">
                <input
                  type="month"
                  value={edu.startDate}
                  onChange={(e) => updateEdu(edu.id, { startDate: e.target.value })}
                  placeholder="Inicio"
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <input
                  type="month"
                  value={edu.endDate || ''}
                  onChange={(e) => updateEdu(edu.id, { endDate: e.target.value })}
                  placeholder="Fin"
                  disabled={edu.isCurrent}
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm disabled:bg-gray-100"
                />
                <label className="flex items-center gap-2 px-3 py-2">
                  <input
                    type="checkbox"
                    checked={edu.isCurrent}
                    onChange={(e) =>
                      updateEdu(edu.id, { isCurrent: e.target.checked, endDate: undefined })
                    }
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">En curso</span>
                </label>
              </div>

              <input
                type="text"
                value={edu.grade || ''}
                onChange={(e) => updateEdu(edu.id, { grade: e.target.value })}
                placeholder="Calificación (opcional)"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />

              <div className="flex justify-end">
                <button
                  onClick={() => deleteEdu(edu.id)}
                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
