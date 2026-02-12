import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utilidad para combinar clases de Tailwind CSS de forma condicional
 * Combina clsx con tailwind-merge para evitar conflictos de clases
 */
export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};
