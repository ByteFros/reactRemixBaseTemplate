# Flujo de Trabajo con Storybook

> Guía completa sobre cómo usar Storybook para desarrollar y documentar componentes

---

## 🎯 Concepto Fundamental

### La Regla de Oro

```
Componente (.tsx) = CÓDIGO REAL
Story (.stories.tsx) = DOCUMENTACIÓN + EJEMPLOS
```

**Solo modificas el componente**, las stories se actualizan automáticamente.

---

## 📝 Ejemplo Práctico: Tu Button Component

### Arquitectura Actual

```tsx
// Button.tsx (Wrapper de HeroUI)
import { Button as HeroButton } from "@heroui/react";

export const Button = ({ variant, color, size, children, ...props }) => {
  return (
    <HeroButton
      variant={variant}
      color={color}
      size={size}
      {...props}
    >
      {children}
    </HeroButton>
  );
};
```

```tsx
// Button.stories.tsx (Solo documentación)
export const Primary: Story = {
  args: {
    variant: "solid",
    color: "primary",
    children: "Primary Button",
  },
};
```

---

## 🔄 Escenario 1: Cambiar el Diseño de un Botón

### Caso: Quieres que el botón primary tenga un gradiente

#### ❌ INCORRECTO - NO hagas esto:

```tsx
// Button.stories.tsx
export const Primary: Story = {
  render: () => (
    <button className="bg-gradient-to-r from-blue-500 to-purple-600"> {/* ❌ */}
      Primary
    </button>
  ),
};
```

**Problema:** Duplicas código, la story no refleja el componente real.

#### ✅ CORRECTO - Haz esto:

**Paso 1: Modifica solo el componente**

```tsx
// Button.tsx
export const Button = ({ variant, color, className, ...props }) => {
  // Agregar clases personalizadas para primary
  const customClasses = color === "primary"
    ? "bg-gradient-to-r from-blue-500 to-purple-600"
    : "";

  return (
    <HeroButton
      variant={variant}
      color={color}
      className={`${customClasses} ${className}`}
      {...props}
    >
      {props.children}
    </HeroButton>
  );
};
```

**Paso 2: La story NO cambia**

```tsx
// Button.stories.tsx - NO TOCAS NADA
export const Primary: Story = {
  args: {
    variant: "solid",
    color: "primary",
    children: "Primary Button",
  },
};
```

**Resultado:**
- ✅ Storybook muestra el botón con gradiente automáticamente
- ✅ Tu app Remix también usa el gradiente
- ✅ Un solo lugar para mantener el código

---

## 🎨 Escenario 2: Cambiar Completamente el Estilo

### Caso: Ya no quieres usar HeroUI, quieres tu propio diseño

#### Paso 1: Reescribe el componente

```tsx
// Button.tsx - ANTES (con HeroUI)
import { Button as HeroButton } from "@heroui/react";

export const Button = (props) => {
  return <HeroButton {...props}>{props.children}</HeroButton>;
};
```

```tsx
// Button.tsx - DESPUÉS (custom)
export const Button = ({ variant, color, size, children, className, ...props }) => {
  const baseClasses = "font-semibold rounded-lg transition-all duration-200";

  const variantClasses = {
    solid: {
      primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-lg",
      secondary: "bg-gray-600 hover:bg-gray-700 text-white",
      danger: "bg-red-600 hover:bg-red-700 text-white",
    },
    bordered: {
      primary: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50",
      secondary: "border-2 border-gray-600 text-gray-600 hover:bg-gray-50",
    },
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={`
        ${baseClasses}
        ${variantClasses[variant]?.[color] || ""}
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};
```

#### Paso 2: Las stories NO cambian

```tsx
// Button.stories.tsx - ¡NO TOCAS NADA!
export const Primary: Story = {
  args: {
    variant: "solid",
    color: "primary",
    children: "Primary Button",
  },
};
```

**Resultado:**
- ✅ Todas las stories siguen funcionando
- ✅ Todos los ejemplos usan el nuevo diseño
- ✅ Cero duplicación de código

---

## 🛠️ Flujo de Trabajo Diario

### Opción A: Desarrollo Guiado por Storybook (Recomendado)

```bash
# Terminal 1: Solo Storybook
pnpm storybook
```

**Workflow:**

1. **Abre Storybook** → `http://localhost:6006`
2. **Navega a tu componente** → `UI/Button`
3. **Edita el componente** → `app/shared/ui/Button.tsx`
4. **Storybook recarga automáticamente** (HMR)
5. **Prueba interactivamente:**
   - Cambia props en los controles
   - Ve todos los estados (hover, disabled, loading)
   - Prueba todos los tamaños y variantes
6. **Repite** hasta que te guste el resultado

**Ventajas:**
- ✅ Ves **todos los estados** simultáneamente
- ✅ No necesitas navegar por la app
- ✅ Feedback inmediato
- ✅ Documentación se actualiza sola

**Ejemplo visual:**
```
┌─────────────────────────────────────┐
│ Storybook (localhost:6006)          │
├─────────────────────────────────────┤
│ UI/Button                           │
│   ├─ Primary        [botón azul]   │
│   ├─ Secondary      [botón gris]   │
│   ├─ Small          [botón pequeño]│
│   ├─ Loading        [spinner]      │
│   └─ Disabled       [opaco]        │
└─────────────────────────────────────┘
         ↓ Editas Button.tsx
         ↓ HMR recarga automático
         ↓ Todos los ejemplos se actualizan
```

### Opción B: Desarrollo Paralelo

```bash
# Terminal 1: Remix
pnpm dev

# Terminal 2: Storybook
pnpm storybook
```

**Workflow:**

1. **Ventana 1:** Storybook (`localhost:6006`) - Componente aislado
2. **Ventana 2:** Remix (`localhost:5173`) - Componente en contexto
3. **Editas** `Button.tsx`
4. **Ambas ventanas** se actualizan automáticamente

**Ventajas:**
- ✅ Ves el componente aislado Y en la app real
- ✅ Validas que funciona en ambos contextos
- ✅ Detectas problemas de integración rápido

---

## 📚 Cuándo SÍ Modificar la Story

### 1. Agregar Nuevos Ejemplos

```tsx
// Button.stories.tsx

// ✅ Agregar un caso de uso nuevo
export const WithLongText: Story = {
  args: {
    children: "This is a very long button text that might wrap",
  },
};

// ✅ Mostrar estado de error
export const ErrorState: Story = {
  args: {
    color: "danger",
    children: "Delete Account",
    startContent: <span>⚠️</span>,
  },
};
```

### 2. Documentar Comportamiento Complejo

```tsx
// Button.stories.tsx

// ✅ Mostrar ejemplo de integración
export const InLoginForm: Story = {
  render: () => (
    <form className="space-y-4 max-w-sm">
      <input
        type="email"
        placeholder="Email"
        className="w-full px-3 py-2 border rounded"
      />
      <input
        type="password"
        placeholder="Password"
        className="w-full px-3 py-2 border rounded"
      />
      <Button type="submit" fullWidth color="primary">
        Sign In
      </Button>
    </form>
  ),
};
```

### 3. Comparar Variantes

```tsx
// Button.stories.tsx

// ✅ Ver todas las variantes juntas
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Button variant="solid">Solid</Button>
      <Button variant="bordered">Bordered</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="light">Light</Button>
    </div>
  ),
};

// ✅ Comparar tamaños
export const SizeComparison: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
```

### 4. Agregar Interactividad para Documentación

```tsx
// Button.stories.tsx
import { fn } from '@storybook/test';

export const Interactive: Story = {
  args: {
    children: "Click me",
    onClick: fn(), // ✅ Ver clicks en el panel Actions
  },
};
```

### 5. Configurar Controles Personalizados

```tsx
// Button.stories.tsx
const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
  argTypes: {
    // ✅ Mejorar la documentación
    color: {
      control: "select",
      options: ["primary", "secondary", "danger"],
      description: "Color theme of the button",
      table: {
        defaultValue: { summary: "primary" },
      },
    },
    size: {
      control: "radio", // ✅ Radio en lugar de select
      options: ["sm", "md", "lg"],
    },
    // ✅ Deshabilitar control para props complejas
    startContent: {
      control: false,
      description: "Icon or element to show at the start",
    },
  },
};
```

---

## 🎯 Casos de Uso Comunes

### Caso 1: Agregar un nuevo tamaño "xl"

**Solo modificas:**
```tsx
// Button.tsx
export interface ButtonProps {
  size?: "sm" | "md" | "lg" | "xl"; // ✅ Agregar "xl"
}

const sizeClasses = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
  xl: "px-8 py-4 text-xl", // ✅ Agregar clase
};
```

**Opcional en story:**
```tsx
// Button.stories.tsx
export const ExtraLarge: Story = {
  args: {
    size: "xl",
    children: "Extra Large Button",
  },
};
```

### Caso 2: Cambiar el color primary de azul a verde

**Solo modificas:**
```tsx
// Button.tsx
const variantClasses = {
  solid: {
    primary: "bg-green-600 hover:bg-green-700", // ✅ Cambio
    // ...
  },
};
```

**No tocas:** `Button.stories.tsx` - ¡Se actualiza solo!

### Caso 3: Agregar animación al hover

**Solo modificas:**
```tsx
// Button.tsx
const baseClasses = "transition-all duration-200 hover:scale-105"; // ✅
```

**No tocas:** Stories - ¡Todas las stories ahora tienen la animación!

---

## 🔍 Debugging con Storybook

### Ver los Props que Recibe el Componente

1. Abre Storybook
2. Selecciona una story
3. Ve al panel **"Controls"** (abajo)
4. Cambia los valores
5. Observa cómo reacciona el componente

### Usar el Panel Actions

```tsx
// Button.stories.tsx
import { fn } from '@storybook/test';

export const Clickable: Story = {
  args: {
    onClick: fn(),
  },
};
```

Ahora cuando hagas click:
- ✅ Se registra en el panel "Actions"
- ✅ Ves los parámetros del evento
- ✅ Cuenta cuántas veces hiciste click

---

## 🚀 Tips Pro

### 1. Usa Decoradores para Contexto

```tsx
// Button.stories.tsx

// ✅ Simular fondo oscuro
export const DarkMode: Story = {
  args: {
    children: "Dark Mode Button",
  },
  decorators: [
    (Story) => (
      <div className="bg-gray-900 p-8">
        <Story />
      </div>
    ),
  ],
};
```

### 2. Parámetros Globales

```tsx
// .storybook/preview.ts

export const parameters = {
  backgrounds: {
    default: "light",
    values: [
      { name: "light", value: "#ffffff" },
      { name: "dark", value: "#1a1a1a" },
    ],
  },
};
```

Ahora puedes cambiar el fondo en cualquier story con un click.

### 3. Autodocs

```tsx
// Button.tsx

export interface ButtonProps {
  /**
   * Visual variant of the button
   * @default "solid"
   */
  variant?: "solid" | "bordered" | "ghost";

  /**
   * Color theme of the button
   * @default "primary"
   */
  color?: "primary" | "secondary" | "danger";
}
```

Los comentarios JSDoc aparecen automáticamente en la documentación de Storybook!

---

## ✅ Checklist de Best Practices

```
□ Componente (.tsx) contiene TODO el código
□ Story (.stories.tsx) solo tiene ejemplos y configuración
□ Uso `args` en lugar de `render` cuando es posible
□ Agregué JSDoc comments para props importantes
□ Creé stories para casos extremos (loading, error, disabled)
□ Usé decoradores para simular contextos
□ Configuré argTypes para mejor experiencia
□ Todas las stories usan el componente real (no código duplicado)
```

---

## 🎉 Resumen

| Acción | Dónde |
|--------|-------|
| Cambiar diseño/estilos | `Button.tsx` |
| Cambiar lógica | `Button.tsx` |
| Agregar props | `Button.tsx` + TypeScript interface |
| Agregar ejemplo de uso | `Button.stories.tsx` |
| Documentar props | JSDoc en `Button.tsx` |
| Configurar controles | `argTypes` en `Button.stories.tsx` |
| Ver todos los estados | Storybook UI |

**La regla de oro:** Si afecta el comportamiento o apariencia → Modifica el componente, NO la story.

---

**Última actualización:** 2025-12-02
