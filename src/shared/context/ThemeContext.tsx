'use client';

import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';
type ResolvedTheme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const getSystemTheme = (): ResolvedTheme => {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const applyThemeToDom = (resolved: ResolvedTheme) => {
  if (typeof document === 'undefined') return;
  
  const root = document.documentElement;
  const current = root.getAttribute('data-theme') || 'light';
  
  // Solo actualizar si es diferente
  if (current !== resolved) {
    console.log('[Theme] Applying theme:', resolved, '(previous:', current, ')');
    root.setAttribute('data-theme', resolved);
    console.log('[Theme] data-theme after update:', root.getAttribute('data-theme'));
  }
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    // Inicializar desde localStorage en el cliente
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('cvapp-theme') as Theme) || 'system';
    }
    return 'system';
  });

  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cvapp-theme') as Theme | null;
      const initial = saved || 'system';
      return initial === 'system' ? getSystemTheme() : initial;
    }
    return 'light';
  });

  // Usar useLayoutEffect para aplicar cambios de DOM de forma síncrona
  useLayoutEffect(() => {
    applyThemeToDom(resolvedTheme);
  }, [resolvedTheme]);

  // Cambiar tema
  const setTheme = (newTheme: Theme) => {
    console.log('[Theme] User selected:', newTheme);
    
    const resolved: ResolvedTheme = newTheme === 'system' ? getSystemTheme() : newTheme;
    
    console.log('[Theme] Resolved to:', resolved);
    
    setThemeState(newTheme);
    setResolvedTheme(resolved);
    localStorage.setItem('cvapp-theme', newTheme);
    
    // Aplicar inmediatamente sin esperar al effect
    applyThemeToDom(resolved);
  };

  // Escuchar cambios en preferencias del sistema
  useEffect(() => {
    if (theme !== 'system') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      console.log('[Theme] System theme changed');
      const newSystemTheme = getSystemTheme();
      setResolvedTheme(newSystemTheme);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
