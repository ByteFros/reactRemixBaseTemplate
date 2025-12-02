# Storybook + Remix - Guía Rápida de Configuración

> Guía condensada para configurar Storybook en proyectos Remix con ESM. Para la guía completa, ver [REMIX_SETUP.md](./REMIX_SETUP.md).

## 🚀 Setup en 5 Pasos

### 1️⃣ Instalar Storybook

```bash
npx storybook@latest init
```

### 2️⃣ Configurar `.storybook/main.ts` (ESM compatible)

```typescript
import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

// ✅ CRÍTICO: Recrear __dirname para ESM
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
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {
      builder: {
        viteConfigPath: path.resolve(__dirname, './vite.config.ts'),
      },
    },
  },
  docs: { autodocs: "tag" },
  viteFinal: async (config) => {
    // ⚠️ Filtrar plugin de React Router (evita conflictos)
    // ⚠️ NO agregar react() manualmente - Storybook ya lo maneja
    if (config.plugins) {
      config.plugins = config.plugins.filter(
        (plugin) => {
          if (!plugin || typeof plugin !== 'object') return true;
          if (!('name' in plugin)) return true;
          return plugin.name !== 'react-router';
        }
      );
    }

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
};

export default config;
```

### 3️⃣ Configurar `.storybook/preview.ts`

```typescript
import type { Preview } from '@storybook/react-vite';
import { HeroUIProvider } from "@heroui/react";
import React from 'react';
import "../app/app.css"; // ✅ Importar estilos globales

const preview: Preview = {
  parameters: {
    // ⚠️ NO usar argTypesRegex en Storybook 10.x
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
      ],
    },
  },
  // ✅ Decorador opcional para HeroUI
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

### 4️⃣ Crear `.storybook/vite.config.ts`

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  resolve: {
    alias: { "~": "/app" },
  },
});
```

### 5️⃣ Actualizar `package.json`

```json
{
  "scripts": {
    "dev": "react-router dev",
    "build": "react-router build",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build"
  }
}
```

## ✅ Verificar Instalación

```bash
pnpm storybook
```

Debería abrir en `http://localhost:6006` sin errores.

---

## 🔑 Puntos Críticos

### ❗️ ESM: `__dirname` no está definido

**Problema:**
```
ReferenceError: __dirname is not defined in ES module scope
```

**Solución:**
```typescript
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
```

### ❗️ Warning: `argTypesRegex` deprecado

**NO hacer:**
```typescript
parameters: {
  actions: { argTypesRegex: "^on[A-Z].*" }, // ❌
}
```

**Hacer:**
```typescript
// En stories individuales
import { fn } from '@storybook/test';

export const Primary: Story = {
  args: {
    onClick: fn(), // ✅
  },
};
```

### ❗️ Conflicto con React Router plugin / Buffering infinito

**Causa:** Plugins duplicados (especialmente `react()`) o React Router sin filtrar.

**Solución:**

1. **Limpiar cachés:**
```bash
rm -rf node_modules/.cache .storybook/.cache storybook-static
```

2. **NO agregar `react()` manualmente en plugins** - Storybook ya lo maneja
3. **Filtrar React Router:**

```typescript
viteFinal: async (config) => {
  if (config.plugins) {
    config.plugins = config.plugins.filter(
      (plugin) => plugin.name !== 'react-router'
    );
  }
  // NO hacer: plugins: [react(), ...] ❌
  return mergeConfig(config, {
    resolve: { /* ... */ },
  });
},
```

---

## 📝 Crear una Story

**Componente:**
```tsx
// app/shared/ui/Button.tsx
export interface ButtonProps {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  onClick?: () => void;
}

export const Button = ({ variant = "primary", children, onClick }: ButtonProps) => {
  return (
    <button onClick={onClick} className={`btn-${variant}`}>
      {children}
    </button>
  );
};
```

**Story:**
```tsx
// app/shared/ui/Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Click me',
    onClick: fn(),
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary',
  },
};
```

---

## 🛠️ Troubleshooting Rápido

| Problema | Solución |
|----------|----------|
| `__dirname is not defined` | Usar `fileURLToPath(import.meta.url)` |
| Buffering infinito / Pantalla blanco | Limpiar cachés + NO agregar `react()` manualmente |
| Estilos no aparecen | Verificar `import "../app/app.css"` en preview.ts |
| Alias `~` no funciona | Configurar en `main.ts` y `vite.config.ts` |
| HeroUI no se ve | Agregar `HeroUIProvider` en decoradores |
| Error con React Router | Filtrar plugin en `viteFinal` |
| No aparecen stories | Verificar que existan archivos `.stories.tsx` |

---

## 📦 Dependencias Mínimas

```bash
pnpm add -D @storybook/react-vite storybook
pnpm add -D @storybook/addon-a11y
pnpm add -D @storybook/addon-docs
pnpm add -D @vitejs/plugin-react
pnpm add -D vite-tsconfig-paths
```

---

## 🎯 Checklist Final

```
□ Storybook instalado
□ main.ts configurado con __dirname correcto
□ preview.ts sin argTypesRegex
□ vite.config.ts creado
□ Estilos importados en preview.ts
□ Scripts actualizados en package.json
□ pnpm storybook funciona sin errores
□ Primera story creada y visible
```

---

**Para más detalles:** Ver [REMIX_SETUP.md](./REMIX_SETUP.md)

**Última actualización:** 2025-12-02
