# Guía: Crear Proyecto React con Remix + Storybook

Guía paso a paso para crear un proyecto desde cero con React Router v7 (Remix) y Storybook para desarrollo de componentes aislados.

---

## 📋 Tabla de Contenidos

1. [Requisitos Previos](#-requisitos-previos)
2. [Crear Proyecto Remix](#-crear-proyecto-remix)
3. [Instalar y Configurar Storybook](#-instalar-y-configurar-storybook)
4. [Configurar Tailwind CSS](#-configurar-tailwind-css)
5. [Crear Primer Componente con Story](#-crear-primer-componente-con-story)
6. [Integrar HeroUI](#-integrar-heroui-opcional)
7. [Scripts y Comandos](#-scripts-y-comandos)
8. [Solución de Problemas](#-solución-de-problemas)

---

## 🔧 Requisitos Previos

```bash
# Node.js 20+ (requerido por React Router v7)
node --version  # Debe ser >= 20.0.0

# pnpm (recomendado) o npm
pnpm --version
# Si no tienes pnpm:
npm install -g pnpm
```

---

## 🚀 Crear Proyecto Remix

### Paso 1: Crear el Proyecto

```bash
# Opción 1: Con React Router CLI (recomendado)
npx create-react-router@latest my-remix-app

# Opción 2: Con Remix CLI (legacy)
npx create-remix@latest my-remix-app

# Navegar al directorio
cd my-remix-app
```

**Opciones durante la instalación:**
```
? Where should we create your new project? ./my-remix-app
? Initialize a new git repository? Yes
? Install dependencies? Yes
? Do you want to use TypeScript? Yes
```

### Paso 2: Estructura Inicial del Proyecto

app/
  routes.ts

  # LAYOUTS (estructura de la app)
  layouts/
    app-shell/
      AppShell.tsx      # layout global (usa Sidebar + Navbar)
      Sidebar.tsx       # como solo tienes una, la puedes dejar aquí
      Navbar.tsx

    auth/
      AuthLayout.tsx

    dashboard/
      DashboardLayout.tsx

  # PAGES (rutas)
  pages/
    _index.tsx
    auth.login.tsx
    auth.register.tsx

    dashboard.tsx
    dashboard._index.tsx
    dashboard.agentes.tsx
    dashboard.agentes.$agentId.tsx
    dashboard.conversaciones.tsx
    dashboard.chat.$conversationId.tsx

  # FEATURES (lógica de negocio por dominio)
  features/
    auth/
      services/
        auth.service.ts
      hooks/
        useLogin.ts
      components/
        LoginForm.tsx

    agentes/
      services/
        agentes.service.ts
      hooks/
        useAgentes.ts
      components/
        AgentTable.tsx
        AgentDetail.tsx

    chat/
      services/
        chat.service.ts
      hooks/
        useConversations.ts
        useChat.ts
      components/
        ConversationList.tsx
        ChatView.tsx

  # SHARED (reutilizable en toda la app)
  shared/
    http/
      httpClient.ts
      endpoints.ts

    ui/
      button/AppButton.tsx
      dropdown/AppDropdown.tsx
      input/AppInput.tsx
      modal/AppModal.tsx

    lib/
      hooks/useDebounce.ts
      utils/formatDate.ts
      config/constants.ts

  styles/
    global.css
    tailwind.css

### Paso 3: Probar que Funciona

```bash
# Iniciar servidor de desarrollo
pnpm dev

# Abrir http://localhost:5173
```

✅ Deberías ver la página de bienvenida de Remix.

---

## 📚 Instalar y Configurar Storybook

### Paso 1: Instalar Storybook

```bash
# Instalar Storybook (usa npx, funciona con pnpm)
npx storybook@latest init
```

**Durante la instalación:**
```
? Do you want to run the 'eslintPlugin' migration? Yes
? Do you want to automatically update your package.json scripts? Yes
```

### Paso 2: Verificar Instalación

```bash
# Verificar que se crearon estos archivos:
ls -la .storybook/
# main.ts
# preview.ts

ls -la stories/
# Ejemplos de historias
```

### Paso 3: Configurar Storybook para Remix/Vite

**IMPORTANTE:** Al trabajar con módulos ESM (type: "module" en package.json), `__dirname` no está disponible. Debemos usar `import.meta.url` y `fileURLToPath`.

Edita `.storybook/main.ts`:

```typescript
// .storybook/main.ts
import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

// ✅ Solución para ESM: Recrear __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config: StorybookConfig = {
  stories: [
    "../app/shared/ui/**/*.stories.@(js|jsx|ts|tsx)",
    "../stories/**/*.stories.@(js|jsx|ts|tsx)"
  ],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",      // Accesibilidad
    "@storybook/addon-docs",
    "@storybook/addon-onboarding"
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {
      builder: {
        viteConfigPath: path.resolve(__dirname, './vite.config.ts'),
      },
    },
  },
  docs: {
    autodocs: "tag",
  },
  viteFinal: async (config) => {
    // ⚠️ Remover plugin de React Router si está presente
    // (puede causar conflictos con el plugin de React de Storybook)
    const filteredPlugins = config.plugins?.filter(
      (plugin) => {
        if (!plugin || typeof plugin !== 'object') return true;
        if (!('name' in plugin)) return true;
        return plugin.name !== 'react-router';
      }
    );

    return mergeConfig(config, {
      plugins: [react(), ...(filteredPlugins || [])],
      resolve: {
        alias: {
          "~": path.resolve(__dirname, "../app"), // ✅ Alias para imports de Remix
        },
      },
    });
  },
};

export default config;
```

### Paso 4: Configurar Preview (Estilos Globales)

**IMPORTANTE:** Storybook 10.x recomienda NO usar `argTypesRegex` y en su lugar usar `fn()` explícitamente en las stories individuales.

Edita `.storybook/preview.ts`:

```typescript
// .storybook/preview.ts
import type { Preview } from '@storybook/react-vite';
import { HeroUIProvider } from "@heroui/react";
import React from 'react';
import "../app/app.css"; // ✅ Importar estilos globales

const preview: Preview = {
  parameters: {
    // ⚠️ NO usar argTypesRegex (deprecado en Storybook 10.x)
    // actions: { argTypesRegex: "^on[A-Z].*" }, // ❌ Remover esta línea
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#1a202c" },
        { name: "gray", value: "#f7fafc" },
      ],
    },
    a11y: {
      test: 'todo'
    }
  },
  // ✅ Decorador para HeroUI (opcional, solo si usas HeroUI)
  decorators: [
    (Story) => (
      React.createElement(HeroUIProvider, null,
        React.createElement('div', { className: 'p-4' },
          React.createElement(Story)
        )
      )
    ),
  ],
};

export default preview;
```

**Nota sobre actions:** Para manejar eventos onClick, onChange, etc., ahora debes usar `fn()` de `@storybook/test` en cada story individual:

```typescript
import { fn } from '@storybook/test';

export const Primary: Story = {
  args: {
    onClick: fn(), // ✅ Forma correcta en Storybook 10.x
  },
};
```

### Paso 5: Crear Configuración Vite para Storybook

Crear `.storybook/vite.config.ts`:

```typescript
// .storybook/vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  resolve: {
    alias: {
      "~": "/app", // Alias para imports de Remix
    },
  },
});
```

Este archivo es importante porque:
- Comparte la configuración de Vite con el proyecto principal
- Asegura que los alias de TypeScript funcionen en Storybook
- Usa `vite-tsconfig-paths` para resolver imports con `~`

### Paso 6: Iniciar Storybook

```bash
pnpm storybook
```

✅ Storybook debería abrirse en `http://localhost:6006`

---

## 🎨 Configurar Tailwind CSS

### Paso 1: Instalar Tailwind

```bash
pnpm add -D tailwindcss @tailwindcss/vite @tailwindcss/postcss postcss autoprefixer
npx tailwindcss init -p
```

**Nota:** Usamos `@tailwindcss/vite` para integración directa con Vite.

### Paso 2: Configurar Tailwind con HeroUI

Edita `tailwind.config.js`:

```javascript
// tailwind.config.js
import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./stories/**/*.{js,jsx,ts,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}", // ✅ HeroUI
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
      },
    },
  },
  darkMode: "class", // ✅ Soporte para modo oscuro
  plugins: [heroui()],
}
```

### Paso 3: Crear Archivo CSS

```bash
# Si no existe, crear app/app.css
touch app/app.css
```

Agrega el contenido con la nueva sintaxis de Tailwind 4.x:

```css
/* app/app.css */
@import "tailwindcss";

/* Custom scrollbar */
.scrollbar-thin::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.scrollbar-thin::-webkit-scrollbar-track {
  background-color: rgb(243 244 246);
}

.scrollbar-thin::-webkit-scrollbar-thumb {
  background-color: rgb(209 213 219);
  border-radius: 0.5rem;
}

.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background-color: rgb(156 163 175);
}

/* Animation utilities */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-in;
}

/* Global styles */
body {
  background-color: rgb(249 250 251);
  color: rgb(17 24 39);
}
```

**IMPORTANTE:** Tailwind CSS 4.x usa `@import "tailwindcss"` en lugar de `@tailwind base/components/utilities`.

### Paso 4: Importar en Root

```tsx
// app/root.tsx
import type { LinksFunction } from "@remix-run/node";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";

import styles from "./app.css";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: styles },
];

export default function App() {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <Outlet />
        <ScrollRestoration />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}
```

---

## 🧩 Crear Primer Componente con Story

### Paso 1: Crear Estructura de Componentes

```bash
mkdir -p app/shared/ui
```

### Paso 2: Crear Componente Button

```tsx
// app/shared/ui/Button.tsx
import React from "react";

export interface ButtonProps {
  /**
   * Variante visual del botón
   */
  variant?: "primary" | "secondary" | "outline" | "ghost";
  /**
   * Tamaño del botón
   */
  size?: "sm" | "md" | "lg";
  /**
   * Texto del botón
   */
  children: React.ReactNode;
  /**
   * Función onClick
   */
  onClick?: () => void;
  /**
   * Estado deshabilitado
   */
  disabled?: boolean;
  /**
   * Clases CSS adicionales
   */
  className?: string;
}

export const Button = ({
  variant = "primary",
  size = "md",
  children,
  onClick,
  disabled = false,
  className = "",
}: ButtonProps) => {
  const baseClasses = "font-medium rounded-lg transition-colors";

  const variantClasses = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    secondary: "bg-slate-600 text-white hover:bg-slate-700",
    outline: "border-2 border-slate-300 text-slate-700 hover:bg-slate-50",
    ghost: "text-slate-700 hover:bg-slate-100",
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const disabledClasses = "opacity-50 cursor-not-allowed";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabled ? disabledClasses : ""}
        ${className}
      `}
    >
      {children}
    </button>
  );
};
```

### Paso 3: Crear Story del Botón

```tsx
// app/shared/ui/Button.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

/**
 * Componente Button - Botón reutilizable con múltiples variantes
 */
const meta = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Historia por defecto
export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Primary Button",
  },
};

// Variantes
export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary Button",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Outline Button",
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
    children: "Ghost Button",
  },
};

// Tamaños
export const Small: Story = {
  args: {
    size: "sm",
    children: "Small Button",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    children: "Large Button",
  },
};

// Estados
export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Disabled Button",
  },
};

// Con onClick
export const WithClick: Story = {
  args: {
    children: "Click Me!",
    onClick: () => alert("Button clicked!"),
  },
};

// Todos los tamaños
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

// Todas las variantes
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};
```

### Paso 4: Ver en Storybook

```bash
pnpm storybook
```

Navega a `UI > Button` en el sidebar de Storybook.

✅ Deberías ver todas las variantes del botón con controles interactivos.

---

## 🎭 Integrar HeroUI (Opcional)

### Paso 1: Instalar HeroUI

```bash
pnpm add @heroui/react framer-motion
```

### Paso 2: Configurar Tailwind para HeroUI

```javascript
// tailwind.config.js
import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./stories/**/*.{js,jsx,ts,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [heroui()],
}
```

### Paso 3: Crear Componente con HeroUI

```tsx
// app/shared/ui/Card.tsx
import { Card as HeroCard, CardBody } from "@heroui/react";

export interface CardProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export const Card = ({ title, description, children }: CardProps) => {
  return (
    <HeroCard className="max-w-md">
      <CardBody>
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <p className="text-slate-600 mb-4">{description}</p>
        {children}
      </CardBody>
    </HeroCard>
  );
};
```

### Paso 4: Story del Card

```tsx
// app/shared/ui/Card.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "./Button";

const meta = {
  title: "UI/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Card Title",
    description: "This is a card description with some text.",
  },
};

export const WithButton: Story = {
  args: {
    title: "Interactive Card",
    description: "Card with a button inside.",
    children: <Button>Click Me</Button>,
  },
};
```

---

## 📜 Scripts y Comandos

Actualiza `package.json`:

```json
{
  "scripts": {
    "dev": "react-router dev",
    "build": "react-router build",
    "start": "react-router-serve ./build/server/index.js",
    "typecheck": "tsc",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build",
    "preview-storybook": "npx http-server storybook-static"
  }
}
```

### Comandos Útiles

```bash
# Desarrollo
pnpm dev              # Remix en http://localhost:5173
pnpm storybook        # Storybook en http://localhost:6006

# Builds
pnpm build            # Build de producción Remix
pnpm build-storybook  # Build estático de Storybook

# Verificación
pnpm typecheck        # Verificar tipos TypeScript

# Preview
pnpm start            # Servidor de producción Remix
pnpm preview-storybook # Ver build de Storybook
```

---

## 🔥 Workflow de Desarrollo

### 1. Desarrollo de Componente Aislado

```bash
# Terminal 1: Storybook
pnpm storybook

# Desarrollar en app/shared/ui/MyComponent.tsx
# Ver cambios en tiempo real en Storybook
```

### 2. Integración en la App

```bash
# Terminal 2: Remix
pnpm dev

# Usar componente en app/routes/
# Ver en la aplicación completa
```

### 3. Desarrollo Paralelo

```
Ventana 1: http://localhost:6006  (Storybook)
Ventana 2: http://localhost:5173  (Remix)

Desarrollas componente → Lo pruebas en Storybook → Lo integras en Remix
```

---

## 🎯 Estructura Recomendada de Componentes

```
app/
├── shared/
│   ├── ui/                      # Componentes base reutilizables
│   │   ├── Button.tsx
│   │   ├── Button.stories.tsx
│   │   ├── Card.tsx
│   │   ├── Card.stories.tsx
│   │   ├── Input.tsx
│   │   └── Input.stories.tsx
│   │
│   └── layouts/                 # Layouts globales
│       ├── Header.tsx
│       ├── Header.stories.tsx
│       ├── Sidebar.tsx
│       └── Sidebar.stories.tsx
│
├── features/                    # Componentes específicos por dominio
│   ├── user/
│   │   └── components/
│   │       ├── UserCard.tsx
│   │       └── UserCard.stories.tsx
│   └── product/
│       └── components/
│           ├── ProductList.tsx
│           └── ProductList.stories.tsx
│
└── routes/                      # Páginas de Remix
    └── _index.tsx
```

---

## 🛠 Solución de Problemas

### ❌ Problema 1: `ReferenceError: __dirname is not defined in ES module scope`

**Causa:** Estás usando `__dirname` en un archivo ESM (cuando `"type": "module"` en package.json).

**Solución:**
```typescript
// .storybook/main.ts
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ahora puedes usar __dirname normalmente
```

### ❌ Problema 2: Warning sobre `argTypesRegex`

**Causa:** Storybook 10.x deprecó `argTypesRegex` en favor de usar `fn()` explícitamente.

**Solución:**
```typescript
// .storybook/preview.ts - Remover esta línea
// actions: { argTypesRegex: "^on[A-Z].*" }, ❌

// En tus stories, usar fn() explícitamente
import { fn } from '@storybook/test';

export const Primary: Story = {
  args: {
    onClick: fn(), // ✅
  },
};
```

### ❌ Problema 3: Conflicto con React Router plugin / Buffering infinito

**Causa:** El plugin de React Router puede causar conflictos con el plugin de React de Storybook. Agregar manualmente `react()` en los plugins también puede causar conflictos porque Storybook ya lo maneja.

**Solución:**
```typescript
// .storybook/main.ts
viteFinal: async (config) => {
  // Filtrar plugin de React Router (NO agregar react() manualmente)
  if (config.plugins) {
    config.plugins = config.plugins.filter(
      (plugin) => {
        if (!plugin || typeof plugin !== 'object') return true;
        if (!('name' in plugin)) return true;
        return plugin.name !== 'react-router';
      }
    );
  }

  // Solo merge resolve config, NO agregar plugins duplicados
  return mergeConfig(config, {
    resolve: {
      alias: {
        "~": path.resolve(__dirname, "../app"),
        "@": path.resolve(__dirname, "../app"),
      },
    },
    optimizeDeps: {
      include: ['@heroui/react', 'framer-motion'],
    },
  });
},
```

**IMPORTANTE:** NO agregues `react()` manualmente en la configuración de plugins. Storybook ya maneja el plugin de React automáticamente.

### ❌ Problema 4: Storybook no encuentra los estilos

**Solución:**
```typescript
// .storybook/preview.ts
import "../app/app.css"; // ✅ Importar estilos globales
```

### ❌ Problema 5: Alias `~` no funciona en Storybook

**Solución 1 - main.ts:**
```typescript
// .storybook/main.ts
viteFinal: async (config) => {
  return mergeConfig(config, {
    resolve: {
      alias: {
        "~": path.resolve(__dirname, "../app"),
      },
    },
  });
},
```

**Solución 2 - vite.config.ts:**
```typescript
// .storybook/vite.config.ts
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tsconfigPaths()], // ✅
  resolve: {
    alias: {
      "~": "/app",
    },
  },
});
```

### ❌ Problema 6: HeroUI no se ve en Storybook

**Solución:**
```typescript
// .storybook/preview.ts
import { HeroUIProvider } from "@heroui/react";
import React from 'react';

export const decorators = [
  (Story) => (
    React.createElement(HeroUIProvider, null,
      React.createElement(Story)
    )
  ),
];
```

### ❌ Problema 7: Error de TypeScript con Stories

**Solución:**
```json
// tsconfig.json
{
  "include": [
    "app/**/*",
    ".storybook/**/*",
    "**/*.stories.tsx"
  ]
}
```

### ❌ Problema 8: Build de Storybook falla

**Solución:**
```bash
# Limpiar cache
rm -rf node_modules/.cache storybook-static

# Reinstalar
pnpm install

# Build de nuevo
pnpm build-storybook
```

### ❌ Problema 9: Tailwind no funciona en Storybook

**Solución:**
```javascript
// tailwind.config.js
export default {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./stories/**/*.{js,jsx,ts,tsx}", // ✅ Incluir stories
  ],
  // ...
}
```

### ❌ Problema 10: Storybook se queda en buffering infinito / Pantalla en blanco

**Causa:** Cachés corruptas o configuración de plugins duplicados.

**Solución paso a paso:**

1. **Limpiar cachés:**
```bash
rm -rf node_modules/.cache .storybook/.cache storybook-static
```

2. **Verificar configuración de main.ts:**
   - NO agregues `react()` manualmente en plugins
   - Asegúrate de filtrar el plugin de React Router
   - NO uses `plugins: [react(), ...]` en `viteFinal`

3. **Verificar que existan stories:**
```bash
# Buscar archivos .stories.tsx
find app -name "*.stories.tsx"
```

Si no hay stories, Storybook cargará pero mostrará pantalla en blanco.

4. **Reiniciar Storybook:**
```bash
pnpm storybook
```

**Ver el archivo de configuración correcto en:** `.storybook/main.ts` (línea 33-57)

---

## 📚 Recursos Adicionales

- [React Router v7 Docs](https://reactrouter.com)
- [Storybook Docs](https://storybook.js.org/docs/react/get-started/introduction)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [HeroUI Docs](https://www.heroui.com)

---

## ✅ Checklist Final

```
□ Proyecto Remix creado
□ Storybook instalado y funcionando
□ Tailwind CSS configurado
□ Primer componente creado
□ Primera story creada
□ Scripts actualizados en package.json
□ Documentación leída
□ Ambos servidores corriendo (dev + storybook)
```

---

## 📦 Resumen de Configuración

### Archivos Clave Creados/Modificados

```
proyecto/
├── .storybook/
│   ├── main.ts              # Configuración principal de Storybook
│   ├── preview.ts           # Estilos y decoradores globales
│   └── vite.config.ts       # Configuración Vite para Storybook
│
├── app/
│   ├── app.css              # Estilos globales con Tailwind
│   └── shared/
│       └── ui/              # Componentes reutilizables con stories
│
├── package.json             # Scripts y dependencias
├── tailwind.config.js       # Configuración de Tailwind + HeroUI
└── tsconfig.json            # Configuración de TypeScript
```

### Dependencias Instaladas

**Producción:**
```json
{
  "@heroui/react": "^2.8.5",
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router": "^7.9.2",
  "framer-motion": "^12.23.25",
  "axios": "^1.13.2",
  "clsx": "^2.1.1",
  "tailwind-merge": "^3.4.0"
}
```

**Desarrollo:**
```json
{
  "@storybook/react-vite": "^10.1.2",
  "storybook": "^10.1.2",
  "@chromatic-com/storybook": "^4.1.3",
  "@storybook/addon-a11y": "^10.1.2",
  "@storybook/addon-docs": "^10.1.2",
  "@storybook/addon-vitest": "^10.1.2",
  "tailwindcss": "^4.1.13",
  "@tailwindcss/vite": "^4.1.13",
  "@vitejs/plugin-react": "^5.1.1",
  "vite-tsconfig-paths": "^5.1.4",
  "typescript": "^5.9.2"
}
```

### Scripts Disponibles

```bash
# Desarrollo
pnpm dev              # Remix en http://localhost:5173
pnpm storybook        # Storybook en http://localhost:6006

# Builds
pnpm build            # Build de producción Remix
pnpm build-storybook  # Build estático de Storybook

# Verificación
pnpm typecheck        # Verificar tipos TypeScript

# Preview
pnpm start            # Servidor de producción Remix
pnpm preview-storybook # Ver build de Storybook
```

### Configuración ESM (Módulos ES)

Este proyecto usa `"type": "module"` en `package.json`, lo que significa:

✅ **Puedes usar:**
- `import/export` (sintaxis ESM)
- `import.meta.url`
- `fileURLToPath` para recrear `__dirname`

❌ **NO puedes usar directamente:**
- `__dirname` (necesitas recrearlo con `fileURLToPath`)
- `__filename` (necesitas recrearlo con `fileURLToPath`)
- `require()` (usa `import` en su lugar)

### Puntos Clave de la Configuración

1. **ESM + __dirname**: Usar `fileURLToPath(import.meta.url)` para recrear `__dirname`
2. **Storybook 10.x**: No usar `argTypesRegex`, usar `fn()` explícitamente
3. **React Router plugin**: Filtrar en `viteFinal` para evitar conflictos
4. **NO agregar react() manualmente**: Storybook ya maneja el plugin de React
5. **Tailwind 4.x**: Usar `@import "tailwindcss"` en lugar de `@tailwind`
6. **HeroUI**: Configurar provider en decoradores de Storybook
7. **Alias `~`**: Configurar en ambos `main.ts` y `vite.config.ts`
8. **Buffering infinito**: Limpiar cachés y verificar configuración de plugins

---

**Última actualización**: 2025-12-02
