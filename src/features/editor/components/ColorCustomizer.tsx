'use client';

import { useState } from 'react';
import { useCVData } from '@/shared/context/CVContext';
import { type TemplateColors } from '@/features/templates/types';

const colorPresets = [
  {
    name: 'Azul Profesional',
    colors: {
      primary: '#2563eb',
      secondary: '#64748b',
      text: '#1e293b',
      background: '#ffffff',
      accent: '#3b82f6',
    },
  },
  {
    name: 'Verde Moderno',
    colors: {
      primary: '#059669',
      secondary: '#6b7280',
      text: '#111827',
      background: '#ffffff',
      accent: '#10b981',
    },
  },
  {
    name: 'Púrpura Creativo',
    colors: {
      primary: '#7c3aed',
      secondary: '#64748b',
      text: '#1e293b',
      background: '#ffffff',
      accent: '#8b5cf6',
    },
  },
  {
    name: 'Naranja Energético',
    colors: {
      primary: '#ea580c',
      secondary: '#78716c',
      text: '#1c1917',
      background: '#ffffff',
      accent: '#f97316',
    },
  },
  {
    name: 'Gris Minimalista',
    colors: {
      primary: '#374151',
      secondary: '#9ca3af',
      text: '#111827',
      background: '#ffffff',
      accent: '#4b5563',
    },
  },
];

export const ColorCustomizer = () => {
  const { getCurrentColors, setCustomColors, resetColors } = useCVData();
  const currentColors = getCurrentColors();
  const [isExpanded, setIsExpanded] = useState(false);

  const handleColorChange = (key: keyof TemplateColors, value: string) => {
    const newColors = {
      ...currentColors,
      [key]: value,
    };
    console.log('[ColorCustomizer] Changing color:', key, '=', value);
    console.log('[ColorCustomizer] New colors:', newColors);
    setCustomColors(newColors);
  };

  const applyPreset = (preset: typeof colorPresets[0]) => {
    console.log('[ColorCustomizer] Applying preset:', preset.name);
    console.log('[ColorCustomizer] Preset colors:', preset.colors);
    setCustomColors(preset.colors);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-white text-lg">🎨</span>
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Personalizar Colores
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Ajusta los colores de tu CV
            </p>
          </div>
        </div>
        <svg
          className={`w-5 h-5 text-gray-400 transition-transform ${
            isExpanded ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Content */}
      {isExpanded && (
        <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-6">
          {/* Presets */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Esquemas de color predefinidos
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {colorPresets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => applyPreset(preset)}
                  className="group relative p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 transition-all hover:shadow-md cursor-pointer"
                >
                  <div className="flex gap-1.5 mb-2">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: preset.colors.primary }}
                    />
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: preset.colors.secondary }}
                    />
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: preset.colors.accent }}
                    />
                  </div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300 block">
                    {preset.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Colors */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Colores personalizados
            </label>
            <div className="space-y-3">
              <ColorInput
                label="Color Principal"
                value={currentColors.primary}
                onChange={(v) => handleColorChange('primary', v)}
              />
              <ColorInput
                label="Color Secundario"
                value={currentColors.secondary}
                onChange={(v) => handleColorChange('secondary', v)}
              />
              <ColorInput
                label="Color de Acento"
                value={currentColors.accent || currentColors.primary}
                onChange={(v) => handleColorChange('accent', v)}
              />
              <ColorInput
                label="Color de Texto"
                value={currentColors.text}
                onChange={(v) => handleColorChange('text', v)}
              />
              <ColorInput
                label="Color de Fondo"
                value={currentColors.background}
                onChange={(v) => handleColorChange('background', v)}
              />
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={resetColors}
            className="w-full px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors cursor-pointer"
          >
            Restaurar colores originales
          </button>
        </div>
      )}
    </div>
  );
};

interface ColorInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const ColorInput = ({ label, value, onChange }: ColorInputProps) => {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-12 h-10 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
        />
      </div>
      <div className="flex-1">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="#000000"
        />
      </div>
    </div>
  );
};
