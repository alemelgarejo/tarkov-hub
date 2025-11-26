# Store

Estado global de la aplicación usando Zustand.

## Stores Planificados

- `useAppStore.ts` - Estado general de la app (theme, settings)
- `useItemsStore.ts` - Estado de items y filtros
- `useQuestsStore.ts` - Estado de quests completadas
- `useUserStore.ts` - Preferencias del usuario

## Ejemplo de Store

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppStore {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'app-store',
    }
  )
);
```

## Convenciones

- Usar Zustand para estado global
- Usar persist middleware para datos que deben guardarse
- Mantener stores pequeños y enfocados
- Prefix con `use`
