'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { type CVData } from '@/shared/types/cv';
import { initialCVData } from '@/shared/constants/initialData';

interface CVContextValue {
  cvData: CVData;
  templateId: string;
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

export const CVProvider = ({ children }: { children: React.ReactNode }) => {
  const [cvData, setCVData] = useState<CVData>(initialCVData);
  const [templateId, setTemplateIdState] = useState<string>(initialCVData.templateId);

  const loadDraft = useCallback(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const { cvData: savedData, templateId: savedTemplateId } = JSON.parse(saved);
        setCVData(savedData);
        setTemplateIdState(savedTemplateId || savedData.templateId);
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
  }, []);

  const resetCVData = useCallback(() => {
    setCVData(initialCVData);
    setTemplateIdState(initialCVData.templateId);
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
