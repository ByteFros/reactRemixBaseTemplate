# React Remix Base Template

Una plantilla moderna y lista para producción para construir aplicaciones full-stack con React Router v7 (Remix), Storybook y HeroUI.

## 🚀 Características

- ⚡️ **React Router v7** - SSR, HMR y data loading optimizado
- 📚 **Storybook 10.x** - Desarrollo de componentes aislados
- 🎨 **Tailwind CSS 4.x** - Estilos modernos con soporte para dark mode
- 🎭 **HeroUI** - Biblioteca de componentes elegantes
- 🔒 **TypeScript** - Type safety de extremo a extremo
- 📦 **Vite** - Build tool ultrarrápido
- 🧪 **Vitest** - Testing unitario con Playwright
- ♿️ **a11y** - Accesibilidad integrada con Storybook addon

## 📋 Inicio Rápido

### Instalación

```bash
# Clonar el repositorio
git clone <tu-repo>
cd reactRemixBaseTemplate

# Instalar dependencias (recomendado pnpm)
pnpm install
```

### Desarrollo

**Opción 1: Solo Remix**
```bash
pnpm dev
```
Abre `http://localhost:5173`

**Opción 2: Solo Storybook**
```bash
pnpm storybook
```
Abre `http://localhost:6006`

**Opción 3: Desarrollo Paralelo (Recomendado)**
```bash
# Terminal 1
pnpm dev

# Terminal 2
pnpm storybook
```
Trabaja con componentes en Storybook y ve la integración en tiempo real en Remix.

## 🏗️ Scripts Disponibles

```bash
# Desarrollo
pnpm dev              # Inicia servidor Remix (localhost:5173)
pnpm storybook        # Inicia Storybook (localhost:6006)

# Build
pnpm build            # Build de producción de Remix
pnpm build-storybook  # Build estático de Storybook

# Testing y Verificación
pnpm typecheck        # Verifica tipos TypeScript

# Preview
pnpm start            # Servidor de producción Remix
pnpm preview-storybook # Preview del build de Storybook
```

## 📁 Estructura del Proyecto

```
reactRemixBaseTemplate/
├── .storybook/           # Configuración de Storybook
│   ├── main.ts           # Config principal (ESM compatible)
│   ├── preview.ts        # Estilos y decoradores globales
│   └── vite.config.ts    # Config Vite para Storybook
│
├── app/
│   ├── layouts/          # Layouts globales (AppShell, Auth, etc.)
│   ├── pages/            # Rutas de la aplicación
│   ├── features/         # Lógica de negocio por dominio
│   │   ├── auth/
│   │   ├── agentes/
│   │   └── chat/
│   ├── shared/           # Código compartido
│   │   ├── ui/           # Componentes reutilizables + stories
│   │   ├── http/         # Cliente HTTP y endpoints
│   │   └── lib/          # Hooks, utils, config
│   ├── app.css           # Estilos globales (Tailwind 4.x)
│   └── root.tsx          # Root de la aplicación
│
├── public/               # Assets estáticos
├── stories/              # Stories adicionales de ejemplo
├── package.json
├── tailwind.config.js    # Config Tailwind + HeroUI
├── vite.config.ts        # Config Vite principal
└── tsconfig.json         # Config TypeScript
```

## 🎨 Desarrollo de Componentes

### Crear un Componente con Story

1. **Crear el componente**
```tsx
// app/shared/ui/Button.tsx
export interface ButtonProps {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export const Button = ({ variant = "primary", children }: ButtonProps) => {
  return <button className={`btn-${variant}`}>{children}</button>;
};
```

2. **Crear la story**
```tsx
// app/shared/ui/Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { variant: 'primary', children: 'Click me' },
};
```

3. **Ver en Storybook**
```bash
pnpm storybook
# Navega a UI > Button
```

## ⚙️ Configuración Importante

### Módulos ESM

Este proyecto usa `"type": "module"`, por lo que:

✅ **Usa:**
- `import/export`
- `import.meta.url`
- `fileURLToPath(import.meta.url)` para `__dirname`

❌ **NO uses:**
- `require()`
- `__dirname` directamente
- `__filename` directamente

### Tailwind 4.x

Usa la nueva sintaxis:
```css
/* app/app.css */
@import "tailwindcss";
```

❌ NO uses: `@tailwind base; @tailwind components;` (sintaxis antigua)

## 📚 Documentación

- **Setup Completo**: Ver [REMIX_SETUP.md](./REMIX_SETUP.md) para guía detallada
- **React Router**: [reactrouter.com](https://reactrouter.com)
- **Storybook**: [storybook.js.org](https://storybook.js.org)
- **HeroUI**: [heroui.com](https://www.heroui.com)
- **Tailwind**: [tailwindcss.com](https://tailwindcss.com)

## 🐳 Deployment

### Docker

```bash
docker build -t my-app .
docker run -p 3000:3000 my-app
```

Compatible con: AWS ECS, Google Cloud Run, Azure Container Apps, Fly.io, Railway

### Build Manual

```bash
pnpm build
pnpm start
```

Despliega la carpeta `build/`:
```
build/
├── client/    # Assets estáticos
└── server/    # Código servidor
```

## 🔧 Solución de Problemas

Ver la sección completa de troubleshooting en [REMIX_SETUP.md](./REMIX_SETUP.md#-solución-de-problemas)

**Problemas comunes:**
- `__dirname is not defined` → Usar `fileURLToPath(import.meta.url)`
- Storybook no encuentra estilos → Verificar imports en `.storybook/preview.ts`
- Alias `~` no funciona → Verificar configuración en `main.ts` y `vite.config.ts`

## 📂 Archivos de Configuración

### `.gitignore`

El proyecto incluye un `.gitignore` completo que ignora:
- Dependencias (`node_modules/`)
- Builds (`build/`, `dist/`, `storybook-static/`)
- Cachés (`.cache/`, `.react-router/`, `.storybook/.cache/`)
- Variables de entorno (`.env*`)
- Logs (`*.log`, `debug-storybook.log`)
- Configuraciones de editores (`.vscode/`, `.idea/`)
- Archivos temporales y de sistema operativo

### `.gitattributes`

Configurado para:
- Normalizar line endings (LF para código, CRLF para Windows scripts)
- Manejar archivos binarios correctamente
- Evitar conflictos en lockfiles

### `.vscode/`

Configuración recomendada para VSCode:
- **settings.json**: Format on save, ESLint, Tailwind CSS
- **extensions.json**: Extensiones recomendadas (Prettier, ESLint, Tailwind)

---

**Template creado para agilizar el desarrollo con las mejores prácticas** ⚡️
