'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { type CVData } from '@/shared/types/cv';
import { type TemplateColors } from '@/features/templates/types';
import { getTemplate } from '@/features/templates/registry';
import { initialCVData } from '@/shared/constants/initialData';

interface CVContextValue {
  cvData: CVData;
  templateId: string;
  customColors: TemplateColors | null;
  getCurrentColors: () => TemplateColors;
  setCustomColors: (colors: TemplateColors) => void;
  resetColors: () => void;
  updateCVData: (data: Partial<CVData>) => void;
  updatePersonalInfo: (info: Partial<CVData['personalInfo']>) => void;
  updateExperience: (experience: CVData['experience']) => void;
  updateEducation: (education: CVData['education']) => void;
  updateSkills: (skills: CVData['skills']) => void;
  updateLanguages: (languages: CVData['languages']) => void;
  updateCertifications: (certifications: CVData['certifications']) => void;
  updateProjects: (projects: CVData['projects']) => void;
  setSummary: (summary: string) => void;
  setTemplateId: (id: string) => void;
  resetCVData: () => void;
  saveDraft: () => void;
  loadDraft: () => void;
}

const CVContext = createContext<CVContextValue | null>(null);

const STORAGE_KEY = 'cvapp-draft';
const COLORS_KEY_PREFIX = 'cvapp-colors-';

export const CVProvider = ({ children }: { children: React.ReactNode }) => {
  const [cvData, setCVData] = useState<CVData>(initialCVData);
  const [templateId, setTemplateIdState] = useState<string>(initialCVData.templateId);
  const [customColors, setCustomColorsState] = useState<TemplateColors | null>(null);

  const loadDraft = useCallback(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const { cvData: savedData, templateId: savedTemplateId } = JSON.parse(saved);
        setCVData(savedData);
        setTemplateIdState(savedTemplateId || savedData.templateId);
        
        // Cargar colores personalizados si existen
        const colorsKey = `${COLORS_KEY_PREFIX}${savedTemplateId || savedData.templateId}`;
        const savedColors = localStorage.getItem(colorsKey);
        if (savedColors) {
          setCustomColorsState(JSON.parse(savedColors));
        }
      }
    } catch (error) {
      console.error('Error loading draft:', error);
    }
  }, []);

  // Cargar draft al montar
  useEffect(() => {
    loadDraft();
  }, [loadDraft]);

  const updateCVData = useCallback((data: Partial<CVData>) => {
    setCVData((prev) => {
      const updated = { ...prev, ...data };
      return updated;
    });
  }, []);

  const updatePersonalInfo = useCallback((info: Partial<CVData['personalInfo']>) => {
    setCVData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info },
    }));
  }, []);

  const updateExperience = useCallback((experience: CVData['experience']) => {
    setCVData((prev) => ({ ...prev, experience }));
  }, []);

  const updateEducation = useCallback((education: CVData['education']) => {
    setCVData((prev) => ({ ...prev, education }));
  }, []);

  const updateSkills = useCallback((skills: CVData['skills']) => {
    setCVData((prev) => ({ ...prev, skills }));
  }, []);

  const updateLanguages = useCallback((languages: CVData['languages']) => {
    setCVData((prev) => ({ ...prev, languages }));
  }, []);

  const updateCertifications = useCallback((certifications: CVData['certifications']) => {
    setCVData((prev) => ({ ...prev, certifications }));
  }, []);

  const updateProjects = useCallback((projects: CVData['projects']) => {
    setCVData((prev) => ({ ...prev, projects }));
  }, []);

  const setSummary = useCallback((summary: string) => {
    setCVData((prev) => ({ ...prev, summary }));
  }, []);

  const setTemplateId = useCallback((id: string) => {
    setTemplateIdState(id);
    setCVData((prev) => ({ ...prev, templateId: id }));
    
    // Reset colores personalizados al cambiar plantilla
    setCustomColorsState(null);
    
    // Intentar cargar colores guardados para la nueva plantilla
    const colorsKey = `${COLORS_KEY_PREFIX}${id}`;
    const savedColors = localStorage.getItem(colorsKey);
    if (savedColors) {
      try {
        setCustomColorsState(JSON.parse(savedColors));
      } catch (error) {
        console.error('Error loading template colors:', error);
      }
    }
  }, []);

  const setCustomColors = useCallback((colors: TemplateColors) => {
    console.log('[CVContext] Setting custom colors:', colors);
    setCustomColorsState(colors);
    // Guardar en localStorage
    const colorsKey = `${COLORS_KEY_PREFIX}${templateId}`;
    localStorage.setItem(colorsKey, JSON.stringify(colors));
    console.log('[CVContext] Saved to localStorage key:', colorsKey);
  }, [templateId]);

  const resetColors = useCallback(() => {
    setCustomColorsState(null);
    const colorsKey = `${COLORS_KEY_PREFIX}${templateId}`;
    localStorage.removeItem(colorsKey);
  }, [templateId]);

  const getCurrentColors = useCallback((): TemplateColors => {
    // Si hay colores personalizados, usarlos
    if (customColors) return customColors;
    
    // Si no, usar los colores por defecto de la plantilla
    try {
      const template = getTemplate(templateId as any);
      return template.config.colors;
    } catch {
      // Fallback a colores por defecto
      return {
        primary: '#2563eb',
        secondary: '#64748b',
        text: '#1e293b',
        background: '#ffffff',
        accent: '#3b82f6',
      };
    }
  }, [customColors, templateId]);

  const resetCVData = useCallback(() => {
    setCVData(initialCVData);
    setTemplateIdState(initialCVData.templateId);
    setCustomColorsState(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const saveDraft = useCallback(() => {
    try {
      const draft = { cvData, templateId };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch (error) {
      console.error('Error saving draft:', error);
    }
  }, [cvData, templateId]);

  // Auto-save cuando cambia el CV
  useEffect(() => {
    const timer = setTimeout(() => {
      saveDraft();
    }, 1000);

    return () => clearTimeout(timer);
  }, [cvData, templateId, saveDraft]);

  return (
    <CVContext.Provider
      value={{
        cvData,
        templateId,
        customColors,
        getCurrentColors,
        setCustomColors,
        resetColors,
        updateCVData,
        updatePersonalInfo,
        updateExperience,
        updateEducation,
        updateSkills,
        updateLanguages,
        updateCertifications,
        updateProjects,
        setSummary,
        setTemplateId,
        resetCVData,
        saveDraft,
        loadDraft,
      }}
    >
      {children}
    </CVContext.Provider>
  );
};

export const useCVData = () => {
  const context = useContext(CVContext);
  if (!context) {
    throw new Error('useCVData must be used within CVProvider');
  }
  return context;
};
