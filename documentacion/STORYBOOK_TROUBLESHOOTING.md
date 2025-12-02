# Storybook Troubleshooting - Problema de Buffering Infinito

> Documento de referencia rápida para solucionar el problema de buffering infinito/pantalla en blanco en Storybook con Remix.

## 🔴 Síntomas del Problema

- Storybook inicia pero se queda en "Loading..."
- Pantalla en blanco después de que carga
- Error 404 en `virtual:/@storybook/builder-vite/vite-app.js`
- El tutorial de Storybook no se muestra
- Console muestra errores de módulos virtuales

## ✅ Solución que Funcionó

### Paso 1: Limpiar Cachés

```bash
# Detener Storybook si está corriendo (Ctrl+C)

# Limpiar todas las cachés
rm -rf node_modules/.cache
rm -rf .storybook/.cache
rm -rf storybook-static
```

### Paso 2: Corregir Configuración de `.storybook/main.ts`

**Problema identificado:** Estábamos agregando manualmente `react()` en los plugins, lo cual causa conflictos porque Storybook ya lo maneja automáticamente.

**Configuración INCORRECTA (❌):**
```typescript
import react from '@vitejs/plugin-react'; // ❌ No necesario

viteFinal: async (config) => {
  return mergeConfig(config, {
    plugins: [react(), ...filteredPlugins], // ❌ Causa conflictos
    resolve: { /* ... */ },
  });
},
```

**Configuración CORRECTA (✅):**
```typescript
// NO importar @vitejs/plugin-react
import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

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
    // ✅ Solo filtrar React Router plugin
    if (config.plugins) {
      config.plugins = config.plugins.filter(
        (plugin) => {
          if (!plugin || typeof plugin !== 'object') return true;
          if (!('name' in plugin)) return true;
          return plugin.name !== 'react-router';
        }
      );
    }

    // ✅ NO agregar plugins manualmente, solo configurar resolve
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

### Paso 3: Verificar que Existan Stories

```bash
# Buscar stories en el proyecto
find app -name "*.stories.tsx"

# O con grep para ver las rutas completas
find app -name "*.stories.tsx" -type f
```

Si no hay stories, Storybook cargará pero mostrará pantalla en blanco.

### Paso 4: Reiniciar Storybook

```bash
pnpm storybook
```

Debería cargar en `http://localhost:6006` y mostrar las stories correctamente.

---

## 🎯 Puntos Clave para Evitar el Problema

### ❌ NO Hacer:

1. **NO importar `@vitejs/plugin-react`** en `.storybook/main.ts`
   ```typescript
   import react from '@vitejs/plugin-react'; // ❌
   ```

2. **NO agregar `react()` manualmente** en la configuración de plugins
   ```typescript
   plugins: [react(), ...otherPlugins] // ❌
   ```

3. **NO usar `mergeConfig` para agregar plugins**
   ```typescript
   return mergeConfig(config, {
     plugins: [...], // ❌
   });
   ```

### ✅ SÍ Hacer:

1. **Dejar que Storybook maneje el plugin de React automáticamente**
2. **Solo filtrar plugins conflictivos** (React Router)
3. **Solo configurar `resolve` y `optimizeDeps`** en `viteFinal`

---

## 🔍 Diagnóstico Adicional

### Si el problema persiste:

1. **Verificar versiones de dependencias:**
```json
{
  "@storybook/react-vite": "^10.1.2",
  "storybook": "^10.1.2",
  "@vitejs/plugin-react": "^5.1.1"
}
```

2. **Verificar que preview.ts importe los estilos:**
```typescript
// .storybook/preview.ts
import "../app/app.css"; // ✅
```

3. **Verificar DevTools del navegador:**
   - Abrir F12 → Network
   - Buscar requests fallidos (404, 500)
   - Ver errores en Console

4. **Intentar en otro puerto:**
```bash
pnpm storybook --port 6007
```

5. **Verificar procesos colgados:**
```bash
# Windows
netstat -ano | findstr :6006
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:6006 | xargs kill -9
```

---

## 📋 Checklist de Solución

Marca cada paso conforme lo completes:

```
□ Detener Storybook
□ Limpiar cachés (node_modules/.cache, .storybook/.cache)
□ Verificar que NO se importa @vitejs/plugin-react en main.ts
□ Verificar que NO se agrega react() en plugins
□ Verificar que se filtra React Router plugin
□ Verificar que existen archivos .stories.tsx
□ Reiniciar Storybook
□ Verificar que carga en http://localhost:6006
□ Confirmar que las stories son visibles
```

---

## 🎉 Resultado Esperado

Después de aplicar la solución:

- Storybook carga en menos de 30 segundos
- Se muestra la interfaz de Storybook correctamente
- Las stories son visibles en el sidebar
- El tutorial de Storybook funciona (si está habilitado)
- Puedes navegar entre diferentes stories
- Los controles interactivos funcionan
- La documentación autodocs se genera correctamente

---

## 📚 Referencias

- **Setup completo**: [REMIX_SETUP.md](./REMIX_SETUP.md)
- **Guía rápida**: [STORYBOOK_QUICKSTART.md](./STORYBOOK_QUICKSTART.md)
- **Problema en la documentación**: Sección "Solución de Problemas" → Problema 10

---

**Última actualización**: 2025-12-02
**Problema resuelto**: Buffering infinito por plugins duplicados
