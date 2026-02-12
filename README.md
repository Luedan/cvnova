# CVApp - Generador de Currículums Profesionales

CVApp es una aplicación web desarrollada en Next.js para crear currículums profesionales de alta calidad utilizando plantillas predefinidas. **100% privado y seguro** - toda tu información permanece en tu navegador.

## 🚀 Características

- ✨ **Plantillas Profesionales**: Diseños optimizados para diferentes industrias
- 🎨 **Editor Intuitivo**: Personaliza cada detalle en tiempo real
- 📄 **Exportación a PDF**: Descarga currículums de alta calidad
- 🔒 **100% Privado**: No guardamos tu información en servidores
- 💾 **Guardado Local**: Tus borradores se guardan en tu dispositivo
- ⚡ **Rápido y Eficiente**: Sin registro, totalmente gratis
- 🌐 **Multiidioma**: Interfaz disponible en Español e Inglés

## 🏗️ Stack Tecnológico

- **Framework**: Next.js 16.1 (App Router)
- **Lenguaje**: TypeScript 5
- **Estilos**: Tailwind CSS 4
- **Generación PDF**: @react-pdf/renderer 4.3
- **Runtime**: React 19

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tuusuario/cvapp.git
cd cvapp

# Instalar dependencias
pnpm install

# Ejecutar servidor de desarrollo
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🛠️ Scripts Disponibles

```bash
pnpm dev      # Servidor de desarrollo
pnpm build    # Build de producción
pnpm start    # Servidor de producción
pnpm lint     # Ejecutar ESLint
```

## 📁 Estructura del Proyecto

```
cvapp/
├── src/
│   ├── app/                    # App Router de Next.js
│   ├── shared/                 # Código compartido
│   │   ├── components/         # Componentes reutilizables
│   │   ├── context/            # React Context (LocaleProvider)
│   │   ├── hooks/              # Custom hooks
│   │   ├── utils/              # Funciones utilitarias
│   │   ├── types/              # Definiciones TypeScript
│   │   ├── i18n/               # Sistema de internacionalización
│   │   │   ├── translations/   # Archivos de traducción (es.ts, en.ts)
│   │   │   └── index.ts        # Configuración i18n
│   │   └── constants/          # Constantes de la aplicación
│   ├── features/               # Módulos por funcionalidad
│   │   ├── templates/          # Sistema de plantillas
│   │   ├── editor/             # Editor de CV
│   │   ├── pdf/                # Generación de PDF
│   │   └── preview/            # Vista previa
│   └── lib/                    # Librerías y configuraciones
├── public/                     # Archivos estáticos
└── tests/                      # Tests
```

### Internacionalización (i18n)

CVApp soporta múltiples idiomas (Español e Inglés) usando un sistema de i18n personalizado:

```typescript
// Uso en componentes
import { useLocale } from '@/shared/context/LocaleContext';

function MyComponent() {
  const { t, locale, setLocale } = useLocale();
  
  return (
    <div>
      <h1>{t.hero.title}</h1>
      <button onClick={() => setLocale('en')}>English</button>
    </div>
  );
}
```

**Agregar un nuevo idioma:**

1. Crea un archivo en `src/shared/i18n/translations/fr.ts` (ejemplo)
2. Agrega el idioma a `src/shared/i18n/index.ts`
3. Actualiza el componente `LanguageSwitcher`

## 📚 Documentación

Para entender las mejores prácticas y convenciones de código de este proyecto, consulta [AGENTS.md](./AGENTS.md).

## 🔒 Privacidad

CVApp está diseñado con la privacidad como prioridad:

- ✅ **Sin servidores**: Tu información nunca sale de tu dispositivo
- ✅ **Sin registro**: No necesitas crear cuenta ni proporcionar email
- ✅ **Sin tracking**: No rastreamos tu actividad
- ✅ **Control total**: Tú decides qué guardar y cuándo borrarlo

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/NuevaCaracteristica`)
3. Revisa [AGENTS.md](./AGENTS.md) para seguir las convenciones
4. Commit tus cambios (`git commit -m 'Add: Nueva característica'`)
5. Push a la rama (`git push origin feature/NuevaCaracteristica`)
6. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- Next.js por el excelente framework
- @react-pdf/renderer por la generación de PDFs
- Tailwind CSS por el sistema de diseño

---

**Hecho con ❤️ para ayudar profesionales a conseguir su próximo empleo**

