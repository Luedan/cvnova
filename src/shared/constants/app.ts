/**
 * Constantes de la aplicación
 * Siguiendo convención UPPER_SNAKE_CASE del AGENTS.md
 */

// Límites y validaciones
export const MAX_FILE_SIZE = 5_000_000; // 5MB
export const MAX_PHOTO_SIZE = 2_000_000; // 2MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;

// LocalStorage keys
export const STORAGE_KEYS = {
  CV_DRAFT: 'cvapp-draft',
  SELECTED_TEMPLATE: 'cvapp-selected-template',
  USER_PREFERENCES: 'cvapp-user-preferences',
} as const;

// Configuración de la aplicación
export const APP_CONFIG = {
  name: 'CVNova',
  version: '1.0.0',
  locale: 'es-ES',
  defaultTemplate: 'modern-professional',
  repositoryUrl: 'https://github.com/Luedan/cvnova',
} as const;

// URLs y rutas
export const ROUTES = {
  HOME: '/',
  TEMPLATES: '/templates',
  EDITOR: '/editor',
  PREVIEW: '/preview',
  TERMS: '/terminos',
  PRIVACY_POLICY: '/privacidad',
} as const;

// Mensajes de error comunes
export const ERROR_MESSAGES = {
  INVALID_EMAIL: 'Email inválido',
  REQUIRED_FIELD: 'Este campo es requerido',
  FILE_TOO_LARGE: 'El archivo es demasiado grande',
  INVALID_FILE_TYPE: 'Tipo de archivo no permitido',
  GENERIC_ERROR: 'Ha ocurrido un error. Por favor, intenta de nuevo.',
} as const;
