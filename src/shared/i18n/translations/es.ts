/**
 * Traducciones en español
 */
import { APP_CONFIG } from '@/shared/constants/app';

export const es = {
  header: {
    features: 'Características',
    howItWorks: 'Cómo funciona',
    privacy: 'Privacidad',
  },
  hero: {
    badge: '100% Privado y Seguro',
    title: 'Crea tu Currículum',
    titleHighlight: 'Profesional en Minutos',
    description: 'Genera currículums impactantes con plantillas diseñadas profesionalmente.',
    descriptionHighlight: 'Tu información permanece 100% privada en tu navegador.',
    ctaPrimary: 'Comenzar Ahora',
    ctaSecondary: 'Ver Plantillas',
    benefits: {
      noRegistration: 'Sin registro',
      totallyFree: 'Totalmente gratis',
      noLimits: 'Sin límites',
    },
  },
  features: {
    title: 'Todo lo que necesitas para destacar',
    subtitle: 'Herramientas profesionales para crear el currículum perfecto',
    cards: {
      templates: {
        title: 'Plantillas Profesionales',
        description: 'Elige entre múltiples diseños optimizados para diferentes industrias y roles profesionales.',
      },
      editor: {
        title: 'Editor Intuitivo',
        description: 'Interfaz fácil de usar que te permite personalizar cada detalle de tu currículum en tiempo real.',
      },
      pdf: {
        title: 'Exportación a PDF',
        description: 'Descarga tu currículum en formato PDF de alta calidad, listo para enviar a empresas.',
      },
      privacy: {
        title: '100% Privado',
        description: 'Tu información nunca se envía a ningún servidor. Todo funciona localmente en tu navegador.',
      },
      storage: {
        title: 'Guardado Local',
        description: 'Guarda tus borradores en tu dispositivo y continúa editando cuando quieras.',
      },
      speed: {
        title: 'Rápido y Eficiente',
        description: 'Crea tu currículum en minutos, no en horas. Interfaz optimizada para máxima productividad.',
      },
    },
  },
  privacy: {
    title: 'Tu Privacidad es Nuestra Prioridad',
    description: `A diferencia de otras herramientas, ${APP_CONFIG.name} funciona completamente en tu navegador.`,
    descriptionHighlight: 'No recopilamos, almacenamos ni compartimos tu información personal.',
    cards: {
      noServers: {
        title: 'Sin Servidores',
        description: 'Tu información nunca sale de tu dispositivo',
      },
      noRegistration: {
        title: 'Sin Registro',
        description: 'No necesitas crear una cuenta ni proporcionar email',
      },
      fullControl: {
        title: 'Control Total',
        description: 'Tú decides qué guardar y cuándo eliminarlo',
      },
    },
  },
  howItWorks: {
    title: 'Cómo Funciona',
    subtitle: 'Tres simples pasos para tu currículum perfecto',
    steps: {
      choose: {
        title: 'Elige una Plantilla',
        description: 'Selecciona el diseño que mejor se adapte a tu industria y estilo profesional.',
      },
      fill: {
        title: 'Completa tu Información',
        description: 'Ingresa tus datos personales, experiencia, educación y habilidades en nuestro editor intuitivo.',
      },
      download: {
        title: 'Descarga tu CV',
        description: 'Obtén tu currículum profesional en PDF de alta calidad, listo para enviar.',
      },
    },
    cta: 'Crear mi Currículum Ahora',
  },
  cta: {
    title: '¿Listo para tu Próximo Trabajo?',
    description: 'Comienza a crear tu currículum profesional ahora mismo. Es gratis, rápido y 100% privado.',
    button: 'Comenzar Gratis',
    backHome: 'Volver al Inicio',
    continue: 'Continuar con esta plantilla',
  },
  templates: {
    title: 'Elige tu Plantilla',
    description: 'Selecciona la plantilla que mejor se adapte a tu perfil profesional',
    features: {
      customize: 'Personalizable',
      customizeDesc: 'Ajusta colores, fuentes y secciones',
      pdf: 'Exporta a PDF',
      pdfDesc: 'Descarga tu CV en formato PDF profesional',
      privacyDesc: 'Todo se procesa localmente en tu navegador',
    },
  },
  editor: {
    changeTemplate: 'Cambiar Plantilla',
    download: 'Descargar PDF',
    downloading: 'Descargando...',
    autoSave: 'Guardado automático cada segundo',
    sections: {
      personal: 'Información Personal',
      summary: 'Resumen',
      experience: 'Experiencia',
      education: 'Educación',
      skills: 'Habilidades',
      languages: 'Idiomas',
      certifications: 'Certificaciones',
      projects: 'Proyectos',
    },
  },
  footer: {
    description: 'Crea currículums profesionales de forma gratuita y privada.',
    product: 'Producto',
    legal: 'Legal',
    terms: 'Términos de Uso',
    privacyPolicy: 'Política de Privacidad',
    copyright: 'Todos los derechos reservados.',
    disclaimer: 'Tu información permanece privada. No guardamos ningún dato en nuestros servidores.',
  },
} as const;
