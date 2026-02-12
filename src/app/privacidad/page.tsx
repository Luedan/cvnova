"use client";

import { APP_CONFIG, ROUTES } from '@/shared/constants/app';
import { useLocale } from '@/shared/context/LocaleContext';

export default function PrivacyPage() {
  const { locale } = useLocale();

  const content =
    locale === 'en'
      ? {
          backHome: '← Back to home',
          title: 'Privacy Policy',
          lastUpdated: 'Last updated: February 12, 2026',
          sections: [
            {
              title: '1. Privacy approach',
              body: `${APP_CONFIG.name} is designed to process resume information primarily in your browser. You control the information you enter and decide whether to save it locally.`,
            },
            {
              title: '2. Information you process while using the app',
              body: 'You may enter personal, professional, academic data, and images. You are responsible for the accuracy, legitimacy, and use of that data.',
            },
            {
              title: '3. Local storage',
              body: 'Some information may be stored in your browser local storage to improve your experience (for example drafts, theme, and language). You can delete this data from your browser settings.',
            },
            {
              title: '4. Third parties',
              body: 'Some features may depend on third-party services (for example donations via PayPal). Use of those services is governed by their own policies and terms.',
            },
            {
              title: '5. Security',
              body: 'Reasonable security measures are applied, but no system is infallible. The user accepts the inherent technological risk of using internet software.',
            },
            {
              title: '6. User responsibility',
              body: 'You are responsible for reviewing your data before exporting or sharing your resume. The developer assumes no responsibility for content errors, third-party recruiter decisions, or consequences arising from use of the generated document.',
            },
            {
              title: '7. Rights and contact',
              body: 'If you have questions about this policy, you can use the official repository for contact or follow-up:',
            },
            {
              title: '8. Changes to this policy',
              body: 'This policy may be updated to reflect service improvements or regulatory changes. Continued use of the platform implies acceptance of the current version.',
            },
          ],
          disclaimer:
            'Notice: this document is a general informational template and does not constitute legal advice. For jurisdiction-specific legal adaptation, consult a professional.',
        }
      : {
          backHome: '← Volver al inicio',
          title: 'Política de Privacidad',
          lastUpdated: 'Última actualización: 12 de febrero de 2026',
          sections: [
            {
              title: '1. Enfoque de privacidad',
              body: `${APP_CONFIG.name} está diseñado para procesar la información del currículum principalmente en tu navegador. Tú controlas la información que ingresas y decides si la guardas localmente.`,
            },
            {
              title: '2. Información que procesas al usar la app',
              body: 'Puedes ingresar datos personales, laborales, académicos e imágenes. Eres responsable de la exactitud, legitimidad y uso de esos datos.',
            },
            {
              title: '3. Almacenamiento local',
              body: 'Parte de la información puede guardarse en el almacenamiento local del navegador para mejorar tu experiencia (por ejemplo, borradores, tema e idioma). Puedes borrar esos datos desde tu navegador.',
            },
            {
              title: '4. Terceros',
              body: 'Algunas funciones pueden depender de servicios de terceros (por ejemplo, donaciones vía PayPal). El uso de esos servicios se rige por sus propias políticas y términos.',
            },
            {
              title: '5. Seguridad',
              body: 'Se aplican medidas razonables de seguridad, pero ningún sistema es infalible. El usuario acepta que existe riesgo tecnológico inherente al uso de internet y software.',
            },
            {
              title: '6. Responsabilidad del usuario',
              body: 'Eres responsable de revisar los datos antes de exportar o compartir tu CV. El desarrollador no asume responsabilidad por errores de contenido, decisiones de terceros reclutadores o consecuencias derivadas del uso del documento generado.',
            },
            {
              title: '7. Derechos y contacto',
              body: 'Si tienes dudas sobre esta política, puedes usar el repositorio oficial para contacto o seguimiento:',
            },
            {
              title: '8. Cambios en esta política',
              body: 'Esta política puede modificarse para reflejar mejoras del servicio o cambios normativos. El uso continuado de la plataforma implica la aceptación de la versión vigente.',
            },
          ],
          disclaimer:
            'Aviso: este documento es un modelo general informativo y no constituye asesoría legal. Para adecuación legal específica en tu país, consulta con un profesional.',
        };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 md:p-10">
        <div className="mb-8">
          <a
            href={ROUTES.HOME}
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            {content.backHome}
          </a>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-3">
            {content.title}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {content.lastUpdated}
          </p>
        </div>

        <div className="space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed">
          {content.sections.slice(0, 6).map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{content.sections[6].title}</h2>
            <p>
              {content.sections[6].body}{' '}
              <a className="text-blue-600 dark:text-blue-400 hover:underline" href={APP_CONFIG.repositoryUrl} target="_blank" rel="noreferrer">{APP_CONFIG.repositoryUrl}</a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{content.sections[7].title}</h2>
            <p>{content.sections[7].body}</p>
          </section>

          <section className="pt-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
            <p>{content.disclaimer}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
