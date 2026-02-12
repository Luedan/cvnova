"use client";

import { APP_CONFIG, ROUTES } from '@/shared/constants/app';
import { useLocale } from '@/shared/context/LocaleContext';

export default function TermsPage() {
  const { locale } = useLocale();

  const content =
    locale === 'en'
      ? {
          backHome: '← Back to home',
          title: 'Terms and Conditions of Use',
          lastUpdated: 'Last updated: February 12, 2026',
          sections: [
            {
              title: '1. Acceptance',
              body: `By accessing and using ${APP_CONFIG.name}, you accept these terms. If you disagree, you must refrain from using the platform.`,
            },
            {
              title: '2. Service scope',
              body: `${APP_CONFIG.name} provides tools to create and export resumes. The service is provided "as is" and may change or be interrupted at any time.`,
            },
            {
              title: '3. Use at your own responsibility',
              body: 'You are solely responsible for the content you enter, its accuracy, and any decisions made using generated documents. Use of the platform and resulting resumes is entirely at your own risk.',
            },
            {
              title: '4. Disclaimer of warranties',
              body: 'We do not guarantee uninterrupted, error-free service or fitness for a particular purpose. We do not guarantee that using a resume created with the platform will produce specific employment outcomes.',
            },
            {
              title: '5. Limitation of liability',
              body: `To the maximum extent permitted by applicable law, the developer and/or owner of ${APP_CONFIG.name} is not liable for direct, indirect, incidental, special, or consequential damages, including loss of data, job opportunities, income, or reputation arising from use of, or inability to use, the platform.`,
            },
            {
              title: '6. User content',
              body: 'You represent that you have rights and authorizations over the information you upload (including text and images). Unlawful, defamatory, fraudulent, or rights-infringing content is prohibited.',
            },
            {
              title: '7. Intellectual property',
              body: `${APP_CONFIG.name} software, design, brand, and components are protected by intellectual property rights. No commercial exploitation license is granted beyond normal platform use.`,
            },
            {
              title: '8. Modifications',
              body: 'These terms may be updated at any time. Continued use after changes implies acceptance of the current version.',
            },
            {
              title: '9. Contact and repository',
              body: 'Official repository:',
            },
          ],
          disclaimer:
            'Notice: this document is a general informational template and does not constitute legal advice. For specific legal protection in your jurisdiction, consult a professional.',
        }
      : {
          backHome: '← Volver al inicio',
          title: 'Términos y Condiciones de Uso',
          lastUpdated: 'Última actualización: 12 de febrero de 2026',
          sections: [
            {
              title: '1. Aceptación',
              body: `Al acceder y utilizar ${APP_CONFIG.name}, aceptas estos términos. Si no estás de acuerdo, debes abstenerte de usar la plataforma.`,
            },
            {
              title: '2. Objeto del servicio',
              body: `${APP_CONFIG.name} ofrece herramientas para crear y exportar currículums. El servicio se proporciona "tal cual" y puede cambiar o interrumpirse en cualquier momento.`,
            },
            {
              title: '3. Uso bajo tu responsabilidad',
              body: 'Eres el único responsable del contenido que ingresas, de su veracidad y de las decisiones que tomes al usar los documentos generados. El uso de la plataforma y de los CV resultantes es exclusivamente bajo tu cuenta y riesgo.',
            },
            {
              title: '4. Exención de garantías',
              body: 'No se garantiza que el servicio sea ininterrumpido, libre de errores o apto para un propósito particular. No se garantiza que el uso de un CV creado con la plataforma produzca resultados laborales específicos.',
            },
            {
              title: '5. Limitación de responsabilidad',
              body: `En la máxima medida permitida por la ley aplicable, el desarrollador y/o titular de ${APP_CONFIG.name} no será responsable por daños directos, indirectos, incidentales, especiales o consecuentes, incluyendo pérdida de datos, oportunidades laborales, ingresos o reputación, derivados del uso o imposibilidad de uso de la plataforma.`,
            },
            {
              title: '6. Contenido del usuario',
              body: 'Declaras que cuentas con los derechos y autorizaciones sobre la información que subes (incluyendo textos e imágenes). Queda prohibido ingresar contenido ilícito, difamatorio, fraudulento o que vulnere derechos de terceros.',
            },
            {
              title: '7. Propiedad intelectual',
              body: `El software, diseño, marca y componentes de ${APP_CONFIG.name} están protegidos por derechos de propiedad intelectual. No se concede licencia de explotación comercial más allá del uso normal de la plataforma.`,
            },
            {
              title: '8. Modificaciones',
              body: 'Estos términos pueden actualizarse en cualquier momento. El uso continuado después de cambios implica aceptación de la versión vigente.',
            },
            {
              title: '9. Contacto y repositorio',
              body: 'Repositorio oficial:',
            },
          ],
          disclaimer:
            'Aviso: este documento es un modelo general informativo y no constituye asesoría legal. Para una protección jurídica específica según tu jurisdicción, consulta con un profesional.',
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
          {content.sections.slice(0, 8).map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{content.sections[8].title}</h2>
            <p>
              {content.sections[8].body}{' '}
              <a className="text-blue-600 dark:text-blue-400 hover:underline" href={APP_CONFIG.repositoryUrl} target="_blank" rel="noreferrer">{APP_CONFIG.repositoryUrl}</a>
            </p>
          </section>

          <section className="pt-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
            <p>{content.disclaimer}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
