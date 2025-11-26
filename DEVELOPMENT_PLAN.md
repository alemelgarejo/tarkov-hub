# 🎯 Tarkov Hub - Plan de Desarrollo

## 📋 Resumen del Proyecto

**Tarkov Hub** es una aplicación de escritorio multiplataforma (Windows, macOS, Linux) construida con Tauri, React, TypeScript y Rust que centraliza toda la información de Escape from Tarkov en un solo lugar.

### Stack Tecnológico

- **Frontend**: React 19 + TypeScript + Tailwind CSS
- **Backend**: Rust (Tauri)
- **Package Manager**: pnpm
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **HTTP Client**: Axios (Frontend) / Reqwest (Rust)
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **Desktop Framework**: Tauri 2.x

---

## 🎨 Estructura del Proyecto

```
tarkov/
├── src/                      # Frontend React
│   ├── components/          # Componentes reutilizables
│   ├── pages/              # Páginas principales
│   ├── hooks/              # Custom React hooks
│   ├── services/           # API services y lógica de datos
│   ├── store/              # Estado global (Zustand)
│   ├── types/              # TypeScript types e interfaces
│   ├── utils/              # Funciones de utilidad
│   ├── App.tsx             # Componente principal
│   ├── main.tsx            # Entry point
│   └── index.css           # Estilos globales + Tailwind
├── src-tauri/               # Backend Rust
│   ├── src/                # Código Rust
│   ├── icons/              # Iconos de la aplicación
│   ├── Cargo.toml          # Dependencias Rust
│   └── tauri.conf.json     # Configuración Tauri
├── public/                  # Assets estáticos
└── package.json            # Dependencias Node
```

---

## 🚀 Fases de Desarrollo

### **Fase 0: Setup Inicial** ✅ COMPLETADO

- [x] Configuración del proyecto Tauri + React
- [x] Instalación de Tailwind CSS
- [x] Configuración de pnpm
- [x] Setup de TypeScript
- [x] Instalación de dependencias base (React Query, Axios, Zustand, React Router)
- [x] Estructura de carpetas
- [x] UI inicial con diseño base
- [x] Configuración de Rust con dependencias HTTP

---

### **Fase 1: Integración de APIs y Data Layer** 🔄 SIGUIENTE

**Objetivo**: Conectar con APIs de Tarkov y establecer la capa de datos

#### 1.1 Investigación y Setup de APIs
- [ ] Investigar APIs disponibles:
  - Tarkov.dev (GraphQL API) - **RECOMENDADA**
  - Tarkov-Tools API
  - Tarkov-Market API
  - Tarkov Tracker API
- [ ] Crear cuenta/API keys si es necesario
- [ ] Documentar endpoints disponibles
- [ ] Crear servicio base de API en Rust

#### 1.2 Modelos de Datos (TypeScript + Rust)
- [ ] Definir interfaces TypeScript para:
  - Items
  - Quests
  - Traders
  - Maps
  - Weapons
  - Ammo
  - Hideout
- [ ] Definir structs Rust equivalentes
- [ ] Crear conversores entre Rust y TS

#### 1.3 Servicios de API
- [ ] Crear servicio Rust para peticiones HTTP
- [ ] Implementar cache local (SQLite o similar)
- [ ] Crear commands Tauri para comunicación frontend-backend
- [ ] Setup React Query con configuración de cache
- [ ] Crear hooks personalizados para cada tipo de datos

**Entregables**:
- Sistema de fetching de datos funcional
- Cache local para trabajo offline
- Hooks React para acceder a datos

---

### **Fase 2: Sistema de Items** 📦

**Objetivo**: Base de datos completa de items con búsqueda y filtros

#### 2.1 Backend - Items
- [ ] Endpoint para obtener todos los items
- [ ] Sistema de filtrado por categoría
- [ ] Sistema de búsqueda por nombre
- [ ] Cache de imágenes de items

#### 2.2 Frontend - Items
- [ ] Página principal de Items
- [ ] Componente ItemCard
- [ ] Barra de búsqueda con filtros
- [ ] Vista de detalles de item
- [ ] Mostrar:
  - Precio en Flea Market
  - Dónde encontrarlo
  - Para qué quests se necesita
  - Stats del item
  - Imagen del item

#### 2.3 Features Avanzadas
- [ ] Comparador de items
- [ ] Favoritos
- [ ] Historial de precios (gráfico)
- [ ] Alertas de precio

**Entregables**:
- Base de datos de items completa
- Sistema de búsqueda y filtrado
- Vista detallada de items

---

### **Fase 3: Sistema de Quests/Misiones** 🎯

**Objetivo**: Tracker completo de misiones con guías

#### 3.1 Backend - Quests
- [ ] Obtener todas las quests por trader
- [ ] Sistema de tracking de progreso (local)
- [ ] Guardar estado de quests completadas

#### 3.2 Frontend - Quests
- [ ] Página de Quests
- [ ] Lista de quests por trader
- [ ] Vista detallada de quest con:
  - Objetivos
  - Recompensas
  - Items necesarios
  - Unlock de items/traders
- [ ] Checkbox para marcar completadas
- [ ] Filtros por trader y estado

#### 3.3 Features Avanzadas
- [ ] Orden recomendado de quests
- [ ] Guías integradas
- [ ] Mapas con ubicaciones marcadas
- [ ] Lista de items necesarios para todas las quests

**Entregables**:
- Sistema completo de tracking de quests
- Guías detalladas
- Progreso persistente

---

### **Fase 4: Mapas Interactivos** 🗺️

**Objetivo**: Mapas detallados con información útil

#### 4.1 Backend - Maps
- [ ] Obtener datos de mapas
- [ ] Extracciones por mapa
- [ ] Spawn points
- [ ] Loot locations

#### 4.2 Frontend - Maps
- [ ] Selector de mapas
- [ ] Visualización de mapa (imagen o canvas)
- [ ] Overlays para:
  - Extracciones
  - Spawns de jugadores
  - Spawns de Scavs
  - Loot spots
  - Stashes
- [ ] Toggles para cada tipo de información
- [ ] Zoom y pan

#### 4.3 Features Avanzadas
- [ ] Rutas recomendadas
- [ ] Timer de extracciones
- [ ] Notas personales en mapa
- [ ] Comparación de mapas

**Entregables**:
- Mapas interactivos funcionales
- Sistema de overlays
- Información detallada de cada mapa

---

### **Fase 5: Sistema de Armas y Mods** 🔫

**Objetivo**: Builder de armas con estadísticas

#### 5.1 Backend - Weapons
- [ ] Obtener todas las armas
- [ ] Obtener todos los mods/attachments
- [ ] Sistema de compatibilidad de mods
- [ ] Calcular stats finales

#### 5.2 Frontend - Weapons
- [ ] Página de armas
- [ ] Lista de armas con filtros
- [ ] Weapon builder interactivo
- [ ] Vista 3D o imagen del arma (si disponible)
- [ ] Stats calculadas en tiempo real:
  - Ergonomía
  - Recoil
  - Velocidad de munición
  - Peso
  - Precio total

#### 5.3 Features Avanzadas
- [ ] Presets populares
- [ ] Guardar builds personalizadas
- [ ] Comparador de armas
- [ ] Calculadora de ROI (return on investment)

**Entregables**:
- Sistema completo de weapon building
- Base de datos de armas y mods
- Calculadora de stats

---

### **Fase 6: Ammo Chart** 💥

**Objetivo**: Comparador completo de munición

#### 6.1 Backend - Ammo
- [ ] Obtener datos de toda la munición
- [ ] Stats de penetración, daño, fragmentación

#### 6.2 Frontend - Ammo
- [ ] Tabla interactiva de munición
- [ ] Filtros por calibre
- [ ] Ordenar por diferentes stats
- [ ] Comparador visual
- [ ] Recomendaciones según armadura enemiga

#### 6.3 Features Avanzadas
- [ ] Simulador de daño vs armadura
- [ ] Calculadora de shots-to-kill
- [ ] Gráficos comparativos

**Entregables**:
- Tabla completa de munición
- Sistema de comparación
- Recomendaciones inteligentes

---

### **Fase 7: Hideout/Refugio** 🏠

**Objetivo**: Planner de hideout con crafting

#### 7.1 Backend - Hideout
- [ ] Obtener upgrades de hideout
- [ ] Materiales necesarios para cada upgrade
- [ ] Recetas de crafting
- [ ] Tiempo de craft

#### 7.2 Frontend - Hideout
- [ ] Vista del hideout completo
- [ ] Planner de upgrades
- [ ] Lista de materiales necesarios
- [ ] Calculadora de crafting
- [ ] Profit calculator para crafts

#### 7.3 Features Avanzadas
- [ ] Optimizador de orden de upgrades
- [ ] Tracking de progreso personal
- [ ] Alertas de crafts rentables

**Entregables**:
- Sistema completo de hideout planning
- Calculadora de crafting
- Optimizador de recursos

---

### **Fase 8: Sistema de Traders** 💼

**Objetivo**: Información completa de traders

#### 8.1 Backend - Traders
- [ ] Info de todos los traders
- [ ] Niveles de lealtad
- [ ] Requisitos para cada nivel
- [ ] Items que venden

#### 8.2 Frontend - Traders
- [ ] Página de traders
- [ ] Vista detallada por trader
- [ ] Calculadora de niveles de lealtad
- [ ] Lista de items por trader y nivel

**Entregables**:
- Sistema completo de traders
- Calculadora de progresión
- Catálogo de items por trader

---

### **Fase 9: Features Adicionales y Polish** ✨

#### 9.1 Settings y Configuración
- [ ] Tema claro/oscuro
- [ ] Configuración de cache
- [ ] Idioma (inglés/español)
- [ ] Hotkeys personalizables
- [ ] Auto-updates

#### 9.2 Performance y Optimización
- [ ] Lazy loading de imágenes
- [ ] Virtualized lists para grandes datasets
- [ ] Optimización de bundle size
- [ ] Cache strategy mejorada

#### 9.3 UX Improvements
- [ ] Loading states
- [ ] Error boundaries
- [ ] Toasts/notifications
- [ ] Keyboard shortcuts
- [ ] Search global (Command/Ctrl + K)

#### 9.4 Offline Mode
- [ ] Detectar estado de conexión
- [ ] Sincronización inteligente
- [ ] Indicador de estado offline

**Entregables**:
- App pulida y optimizada
- Experiencia de usuario mejorada
- Modo offline funcional

---

### **Fase 10: Build y Distribución** 📦

#### 10.1 Build para Windows
- [ ] Configurar Windows Installer
- [ ] Code signing (opcional)
- [ ] Test en Windows

#### 10.2 Build para macOS
- [ ] Configurar .dmg installer
- [ ] Notarization de Apple (si es posible)
- [ ] Test en macOS

#### 10.3 Build para Linux
- [ ] AppImage
- [ ] .deb package
- [ ] Test en diferentes distros

#### 10.4 Distribución
- [ ] GitHub Releases
- [ ] Auto-updater
- [ ] Changelog
- [ ] Documentación de usuario

**Entregables**:
- Instaladores para todas las plataformas
- Sistema de auto-updates
- Documentación completa

---

## 📊 APIs y Recursos

### APIs Principales a Utilizar

1. **Tarkov.dev GraphQL API** (Recomendada)
   - URL: `https://api.tarkov.dev/graphql`
   - Documentación: https://tarkov.dev/api/
   - Features:
     - Items completos con imágenes
     - Precios del Flea Market
     - Quests
     - Maps
     - Traders
     - Crafts
     - Barters

2. **Tarkov-Tools API**
   - Backup/complemento de tarkov.dev

3. **Tarkov Wiki**
   - Para información adicional y guías

### Recursos de Imágenes
- Items: Disponibles en tarkov.dev
- Mapas: Tarkov Wiki / Community resources
- Iconos: Tarkov oficial / Community packs

---

## 🛠️ Comandos Útiles

```bash
# Desarrollo
pnpm dev                 # Iniciar app en modo desarrollo

# Build
pnpm build              # Build para producción
pnpm tauri build        # Build completo con Tauri

# Otros
pnpm install            # Instalar dependencias
cargo check             # Verificar código Rust
cargo build             # Build backend Rust
```

---

## 📝 Notas Importantes

### Consideraciones de Desarrollo

1. **APIs Rate Limiting**: Implementar cache agresivo para no sobrecargar las APIs
2. **Offline First**: La app debe funcionar sin conexión una vez descargados los datos
3. **Performance**: Datasets grandes (items, ammo) deben usar virtualización
4. **Updates**: Los datos del juego cambian con cada wipe/patch
5. **Imágenes**: Cachear imágenes localmente para velocidad

### Prioridades

1. **ALTA**: Items, Quests, Maps - Son lo más usado
2. **MEDIA**: Weapons, Ammo, Hideout - Muy útiles pero menos críticos
3. **BAJA**: Traders, Features adicionales - Nice to have

### Testing en Windows

- La app debe probarse regularmente en Windows
- Considerar diferencias de rutas de archivos (Windows usa backslash)
- WebView2 viene preinstalado en Windows 10/11

---

## 🎯 Métricas de Éxito

- [ ] Aplicación arranca en menos de 3 segundos
- [ ] Búsqueda de items responde en menos de 100ms
- [ ] Todas las features principales funcionan offline
- [ ] Bundle size < 50MB
- [ ] Funciona en Windows 10/11, macOS 11+, Linux

---

## 📅 Timeline Estimado

- **Fase 1**: 3-5 días (APIs y Data Layer)
- **Fase 2**: 2-3 días (Items)
- **Fase 3**: 2-3 días (Quests)
- **Fase 4**: 3-4 días (Maps)
- **Fase 5**: 3-4 días (Weapons)
- **Fase 6**: 1-2 días (Ammo)
- **Fase 7**: 2-3 días (Hideout)
- **Fase 8**: 1-2 días (Traders)
- **Fase 9**: 2-3 días (Polish)
- **Fase 10**: 2-3 días (Build & Distribution)

**Total estimado**: 3-4 semanas de desarrollo activo

---

## 🤝 Contribuciones Futuras

Ideas para expandir el proyecto:

- [ ] Integración con Tarkov Tracker para stats personales
- [ ] Sistema de notas y planificación de raids
- [ ] Calculadora de profit por raid
- [ ] Overlay en juego (complicado con anti-cheat)
- [ ] Comunidad integrada (compartir builds, rutas, etc.)
- [ ] Machine learning para predicción de precios
- [ ] Modo streamer (ocultar información sensible)

---

## 📚 Recursos Adicionales

- [Tauri Documentation](https://tauri.app/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Tarkov Wiki](https://escapefromtarkov.fandom.com/)
- [Tarkov.dev](https://tarkov.dev/)

---

**Última actualización**: 26 de Noviembre, 2024
**Versión**: 0.1.0
**Estado**: Setup Inicial Completo ✅
