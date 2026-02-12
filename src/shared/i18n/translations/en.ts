/**
 * English translations
 */
import { APP_CONFIG } from '@/shared/constants/app';

export const en = {
  header: {
    features: 'Features',
    howItWorks: 'How it Works',
    privacy: 'Privacy',
  },
  hero: {
    badge: '100% Private & Secure',
    title: 'Create Your',
    titleHighlight: 'Professional Resume in Minutes',
    description: 'Generate stunning resumes with professionally designed templates.',
    descriptionHighlight: 'Your information stays 100% private in your browser.',
    ctaPrimary: 'Get Started',
    ctaSecondary: 'View Templates',
    benefits: {
      noRegistration: 'No sign-up',
      totallyFree: 'Totally free',
      noLimits: 'No limits',
    },
  },
  features: {
    title: 'Everything you need to stand out',
    subtitle: 'Professional tools to create the perfect resume',
    cards: {
      templates: {
        title: 'Professional Templates',
        description: 'Choose from multiple designs optimized for different industries and professional roles.',
      },
      editor: {
        title: 'Intuitive Editor',
        description: 'User-friendly interface that lets you customize every detail of your resume in real-time.',
      },
      pdf: {
        title: 'PDF Export',
        description: 'Download your resume in high-quality PDF format, ready to send to companies.',
      },
      privacy: {
        title: '100% Private',
        description: 'Your information is never sent to any server. Everything works locally in your browser.',
      },
      storage: {
        title: 'Local Storage',
        description: 'Save your drafts on your device and continue editing whenever you want.',
      },
      speed: {
        title: 'Fast & Efficient',
        description: 'Create your resume in minutes, not hours. Interface optimized for maximum productivity.',
      },
    },
  },
  privacy: {
    title: 'Your Privacy is Our Priority',
    description: `Unlike other tools, ${APP_CONFIG.name} works completely in your browser.`,
    descriptionHighlight: 'We do not collect, store, or share your personal information.',
    cards: {
      noServers: {
        title: 'No Servers',
        description: 'Your information never leaves your device',
      },
      noRegistration: {
        title: 'No Sign-up',
        description: 'No need to create an account or provide email',
      },
      fullControl: {
        title: 'Full Control',
        description: 'You decide what to save and when to delete it',
      },
    },
  },
  howItWorks: {
    title: 'How It Works',
    subtitle: 'Three simple steps to your perfect resume',
    steps: {
      choose: {
        title: 'Choose a Template',
        description: 'Select the design that best fits your industry and professional style.',
      },
      fill: {
        title: 'Fill Your Information',
        description: 'Enter your personal data, experience, education, and skills in our intuitive editor.',
      },
      download: {
        title: 'Download Your Resume',
        description: 'Get your professional resume in high-quality PDF, ready to send.',
      },
    },
    cta: 'Create My Resume Now',
  },
  cta: {
    title: 'Ready for Your Next Job?',
    description: 'Start creating your professional resume right now. It\'s free, fast, and 100% private.',
    button: 'Get Started Free',
    backHome: 'Back to Home',
    continue: 'Continue with this template',
  },
  templates: {
    title: 'Choose Your Template',
    description: 'Select the template that best fits your professional profile',
    features: {
      customize: 'Customizable',
      customizeDesc: 'Adjust colors, fonts, and sections',
      pdf: 'Export to PDF',
      pdfDesc: 'Download your resume in professional PDF format',
      privacyDesc: 'Everything is processed locally in your browser',
    },
  },
  editor: {
    changeTemplate: 'Change Template',
    download: 'Download PDF',
    downloading: 'Downloading...',
    autoSave: 'Auto-save every second',
    sections: {
      personal: 'Personal Information',
      summary: 'Summary',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
      languages: 'Languages',
      certifications: 'Certifications',
      projects: 'Projects',
    },
  },
  footer: {
    description: 'Create professional resumes for free and privately.',
    product: 'Product',
    legal: 'Legal',
    terms: 'Terms of Use',
    privacyPolicy: 'Privacy Policy',
    copyright: 'All rights reserved.',
    disclaimer: 'Your information stays private. We don\'t store any data on our servers.',
  },
} as const;
