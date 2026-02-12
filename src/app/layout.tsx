import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { APP_CONFIG } from "@/shared/constants/app";
import { LocaleProvider } from "@/shared/context/LocaleContext";
import { CVProvider } from "@/shared/context/CVContext";
import { ThemeProvider } from "@/shared/context/ThemeContext";
import "./globals.css";

const THEME_INIT_SCRIPT = `
  (function() {
    try {
      var saved = localStorage.getItem('cvapp-theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var theme = saved === 'light' || saved === 'dark'
        ? saved
        : (prefersDark ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', theme);
    } catch {
      var fallbackTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', fallbackTheme);
    }
  })();
`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${APP_CONFIG.name} - Create Your Professional Resume Free | Crea tu Currículum Profesional Gratis`,
  description: "Generate professional high-quality resumes with predefined templates. 100% private and free. | Genera currículums profesionales de alta calidad con plantillas predefinidas. 100% privado y gratuito.",
  keywords: ["resume", "CV", "curriculum vitae", "currículum", "plantillas", "templates", "PDF", "resume builder", "generador de CV"],
  authors: [{ name: APP_CONFIG.name }],
  openGraph: {
    title: `${APP_CONFIG.name} - Create Your Professional Resume Free`,
    description: "Generate professional high-quality resumes with predefined templates. 100% private and free.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <link rel="icon" href="/logo-cvnova.svg" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <LocaleProvider>
            <CVProvider>
              {children}
            </CVProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
