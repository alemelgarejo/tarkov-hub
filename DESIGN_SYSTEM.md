# 🎨 Tarkov Hub - Design System

## Overview

El diseño de Tarkov Hub está inspirado en la estética militar, táctica y realista de Escape from Tarkov. El objetivo es crear una interfaz que se sienta auténtica al juego: oscura, funcional, con elementos militares y una sensación "cruda" de campo de batalla.

---

## 🎨 Color Palette - "Tarkov Tactical"

### Background Colors
```css
--tarkov-bg-primary: #0e0e0e     /* Negro profundo, fondo principal */
--tarkov-bg-secondary: #1a1a1a   /* Gris muy oscuro, para secciones */
--tarkov-bg-tertiary: #252525    /* Gris oscuro, para elementos elevados */
--tarkov-bg-hover: #2d2d2d       /* Estado hover */
```

### Accent Colors (Inspirado en caqui militar)
```css
--tarkov-accent-primary: #9a8866   /* Caqui/tierra principal */
--tarkov-accent-secondary: #7a6f5d /* Caqui oscuro */
--tarkov-accent-tan: #c4b89a       /* Tan claro, para highlights */
--tarkov-accent-light: #d4c4a8     /* Tan muy claro */
```

### Text Colors
```css
--tarkov-text-primary: #e8e6e3     /* Texto principal - casi blanco sucio */
--tarkov-text-secondary: #9a9283   /* Texto secundario - gris caqui */
--tarkov-text-muted: #6b6658       /* Texto apagado */
```

### Border Colors
```css
--tarkov-border: #3d3d3d           /* Bordes estándar */
--tarkov-border-light: #4d4d4d     /* Bordes claros */
--tarkov-border-accent: #9a8866    /* Bordes de acento */
```

### Status Colors
```css
--tarkov-status-danger: #c73838    /* Rojo militar para peligro */
--tarkov-status-warning: #d4a140   /* Amarillo/dorado para advertencias */
--tarkov-status-success: #5a8a3a   /* Verde militar para éxito */
--tarkov-status-info: #4a7a9a      /* Azul apagado para info */
```

---

## 📝 Typography

### Font Families

**Primary Font - Roboto Condensed**
- Usada para todo el texto general
- Condensada, militar, funcional
- Pesos: 300 (Light), 400 (Regular), 700 (Bold)

**Display Font - Bender**
- Usada para títulos principales y elementos destacados
- Estilo stencil/militar característico de Tarkov
- Solo en mayúsculas

### Font Usage

```tsx
// Texto general
className="font-condensed"

// Títulos y elementos militares
className="font-tarkov"

// Respeta el estilo de Tarkov: TODO EN MAYÚSCULAS
text-transform: uppercase;
letter-spacing: 0.5px;
```

---

## 🎯 Design Principles

### 1. Military & Tactical
- Diseño funcional, no decorativo
- Elementos rectangulares, sin bordes redondeados excesivos
- Bordes definidos y sólidos
- Tipografía en mayúsculas
- Iconografía minimalista (usar ▣ como ícono genérico)

### 2. Dark & Gritty
- Fondo negro/gris muy oscuro
- Sin colores brillantes o saturados
- Paleta de tierra, caqui, y tonos militares
- Textura de ruido sutil para efecto "sucio"

### 3. Functional & Informative
- Densidad de información alta
- Sin animaciones excesivas
- UI clara y legible
- Estados visuales evidentes
- Jerarquía visual clara

### 4. Authentic Tarkov Feel
- Elementos que recuerdan al menú del juego
- Estética de sistemas militares/tácticos
- Sensación de "base de datos táctica"
- Información técnica y precisa

---

## 🧩 Component Styles

### Buttons

**Primary Button (Accent)**
```tsx
className="px-6 py-3 bg-tarkov-accent-primary text-tarkov-bg-primary 
           border-2 border-tarkov-accent-tan font-bold tracking-wider 
           hover:bg-tarkov-accent-tan transition-all"
```

**Secondary Button**
```tsx
className="px-4 py-2 bg-tarkov-bg-tertiary border border-tarkov-border 
           hover:border-tarkov-accent-primary hover:bg-tarkov-bg-hover 
           transition-all text-tarkov-text-primary font-bold tracking-wider"
```

**Tab Button (Active)**
```tsx
className="bg-tarkov-accent-primary text-tarkov-bg-primary 
           border-2 border-tarkov-accent-tan shadow-tarkov-glow"
```

**Tab Button (Inactive)**
```tsx
className="bg-tarkov-bg-tertiary text-tarkov-text-secondary 
           border-2 border-tarkov-border 
           hover:border-tarkov-accent-secondary hover:text-tarkov-text-primary"
```

### Cards

**Feature Card**
```tsx
<div className="bg-tarkov-bg-secondary border-2 border-tarkov-border 
                hover:border-tarkov-accent-primary transition-all 
                shadow-tarkov">
  {/* Header */}
  <div className="border-b-2 border-tarkov-border bg-tarkov-bg-tertiary 
                  px-4 py-2">
    <span className="font-tarkov text-sm text-tarkov-accent-tan">
      TITLE
    </span>
  </div>
  {/* Body */}
  <div className="p-4">
    <p className="text-sm text-tarkov-text-secondary">Content</p>
  </div>
</div>
```

### Headers

**Page Header**
```tsx
<header className="bg-tarkov-bg-secondary border-b-2 border-tarkov-accent-primary 
                   sticky top-0 z-50 shadow-tarkov-lg">
  <h1 className="font-tarkov tracking-wider text-tarkov-accent-tan 
                 tarkov-text-glow">
    TARKOV HUB
  </h1>
</header>
```

### Status Indicators

**Online Indicator**
```tsx
<div className="flex items-center gap-2 px-3 py-1 bg-tarkov-bg-tertiary 
                border border-tarkov-border">
  <div className="w-2 h-2 bg-tarkov-status-success rounded-full animate-pulse"></div>
  <span className="text-xs text-tarkov-text-secondary">ONLINE</span>
</div>
```

**Warning Banner**
```tsx
<div className="border-2 border-tarkov-status-warning bg-tarkov-bg-secondary 
                p-6 shadow-tarkov">
  <div className="flex items-start gap-4">
    <div className="text-3xl text-tarkov-status-warning">⚠</div>
    <div>
      <h3 className="text-lg font-bold text-tarkov-status-warning">
        WARNING TITLE
      </h3>
      <p className="text-tarkov-text-secondary text-sm">Content</p>
    </div>
  </div>
</div>
```

---

## 🎭 Special Effects

### Text Glow (For Important Titles)
```tsx
className="tarkov-text-glow"
// Adds: text-shadow: 0 0 10px rgba(154, 136, 102, 0.5);
```

### Box Shadows
```css
shadow-tarkov         /* Standard shadow */
shadow-tarkov-lg      /* Large shadow */
shadow-tarkov-inner   /* Inner shadow for recessed look */
shadow-tarkov-glow    /* Accent glow effect */
```

### Background Noise
```tsx
<div className="fixed inset-0 bg-tarkov-noise opacity-10 
                pointer-events-none z-0"></div>
```
Añade textura sutil tipo "ruido" para efecto realista

### Scanlines (Optional)
```css
background-image: 
  repeating-linear-gradient(0deg, transparent, transparent 2px, 
                           rgba(0,0,0,.3) 2px, rgba(0,0,0,.3) 4px);
```

---

## 📐 Spacing & Layout

### Container Spacing
```tsx
className="container mx-auto px-6 py-8"
```

### Grid Layouts
```tsx
// 3 columnas en desktop
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"

// Información densa
className="grid grid-cols-1 md:grid-cols-3 gap-4"
```

### Section Spacing
```tsx
className="space-y-8"  // Entre secciones principales
className="space-y-4"  // Entre elementos relacionados
```

---

## 🎪 Animations

**Minimal y Funcionales**
- Pulse para indicadores de estado
- Transitions suaves para hover/focus
- Sin animaciones decorativas innecesarias

```css
transition-all        /* Para cambios de estado generales */
animate-pulse        /* Solo para indicadores activos */
```

---

## 🖼️ Iconography

### Style Guide
- Usar caracteres Unicode cuando sea posible: ▣ ⚠ ⚙ →
- Iconos minimalistas
- Mismo peso visual que el texto
- Color: usar colores de acento o texto secundario

### Common Icons
```
▣ - Elemento genérico/módulo
⚠ - Advertencia
⚙ - Configuración
→ - Acción/navegación
● - Estado/indicador
```

---

## 📱 Responsive Design

### Breakpoints
```
sm: 640px   - Small devices
md: 768px   - Medium devices (tablets)
lg: 1024px  - Large devices (desktop)
xl: 1280px  - Extra large
```

### Mobile Considerations
- Navigation tabs scroll horizontalmente
- Grid se colapsa a 1 columna
- Mantener legibilidad y funcionalidad
- Spacing reducido apropiadamente

---

## ✅ Do's

✅ Usar mayúsculas para títulos y elementos importantes
✅ Mantener bordes definidos (2px cuando sea importante)
✅ Usar la paleta de colores tierra/caqui
✅ Espaciado generoso pero funcional
✅ Alto contraste para legibilidad
✅ Estados visuales claros (hover, active, disabled)
✅ Tipografía condensada para eficiencia de espacio
✅ Elementos rectangulares/cuadrados
✅ Sensación militar y táctica

---

## ❌ Don'ts

❌ NO usar colores brillantes o saturados (excepto para warnings)
❌ NO usar bordes redondeados excesivos (border-radius grandes)
❌ NO usar animaciones decorativas o distractoras
❌ NO usar tipografía script o decorativa
❌ NO usar fondos blancos o muy claros
❌ NO ignorar la jerarquía visual
❌ NO usar iconos coloridos o cartoon-style
❌ NO mezclar mayúsculas/minúsculas en títulos
❌ NO usar gradientes coloridos (solo sutiles en backgrounds)

---

## 🎨 Usage Examples

### Section Header
```tsx
<div className="border-2 border-tarkov-accent-primary bg-tarkov-bg-secondary p-8">
  <div className="border-l-4 border-tarkov-accent-tan pl-6">
    <h2 className="text-4xl font-tarkov tracking-wider text-tarkov-accent-tan 
                   tarkov-text-glow">
      SECTION TITLE
    </h2>
    <p className="text-tarkov-text-secondary text-lg tracking-wide">
      Subtitle or description
    </p>
  </div>
</div>
```

### Data Display
```tsx
<div className="bg-tarkov-bg-secondary border border-tarkov-border p-4">
  <div className="text-2xl font-tarkov text-tarkov-accent-primary mb-2">
    8
  </div>
  <div className="text-sm text-tarkov-text-secondary">
    LABEL
  </div>
</div>
```

### Interactive Element
```tsx
<button className="group">
  <div className="border-2 border-tarkov-border hover:border-tarkov-accent-primary 
                  transition-all bg-tarkov-bg-secondary p-4">
    <span className="text-tarkov-text-primary group-hover:text-tarkov-accent-tan">
      → CLICK HERE
    </span>
  </div>
</button>
```

---

## 🔧 Tailwind Custom Classes

Todas las clases custom están definidas en `tailwind.config.js`:

```javascript
colors: {
  tarkov: { /* ... */ }
}

fontFamily: {
  'tarkov': ['Bender', 'monospace'],
  'condensed': ['Roboto Condensed', 'sans-serif'],
}

boxShadow: {
  'tarkov': /* ... */,
  'tarkov-lg': /* ... */,
  'tarkov-inner': /* ... */,
  'tarkov-glow': /* ... */,
}
```

---

## 📚 References

- **Escape from Tarkov UI**: Observar los menús del juego para inspiración
- **Military UI Design**: Interfaces de equipos tácticos, HUDs militares
- **Color Palette**: Basado en equipamiento militar (caqui, tierra, verde oliva)
- **Typography**: Fuentes condensadas y stencil típicas de marcaje militar

---

## 🎯 Next Steps for Design

1. **Crear componentes reutilizables** con este sistema
2. **Iconografía custom** si es necesario
3. **Animaciones sutiles** para feedback
4. **Loading states** con estilo Tarkov
5. **Empty states** con mensajes tipo "NO DATA AVAILABLE"
6. **Error states** con estilo de alerta militar

---

**Remember**: El objetivo es que cada elemento se sienta como parte del universo de Tarkov - funcional, militar, táctico y auténtico.

---

**Last Updated**: November 26, 2024
