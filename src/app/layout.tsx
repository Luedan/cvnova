import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LocaleProvider } from "@/shared/context/LocaleContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CVApp - Create Your Professional Resume Free | Crea tu Currículum Profesional Gratis",
  description: "Generate professional high-quality resumes with predefined templates. 100% private and free. | Genera currículums profesionales de alta calidad con plantillas predefinidas. 100% privado y gratuito.",
  keywords: ["resume", "CV", "curriculum vitae", "currículum", "plantillas", "templates", "PDF", "resume builder", "generador de CV"],
  authors: [{ name: "CVApp" }],
  openGraph: {
    title: "CVApp - Create Your Professional Resume Free",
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
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LocaleProvider>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
