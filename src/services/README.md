# Services

Servicios para comunicación con APIs y lógica de negocio.

## Servicios Planificados

- `api.ts` - Cliente base de API (Axios config)
- `tarkovApi.ts` - Wrapper para Tarkov.dev API
- `itemsService.ts` - Lógica de items
- `questsService.ts` - Lógica de quests
- `mapsService.ts` - Lógica de mapas
- `weaponsService.ts` - Lógica de armas
- `cacheService.ts` - Sistema de cache

## Estructura Típica

```typescript
// itemsService.ts
export const itemsService = {
  getAllItems: async () => { /* ... */ },
  getItemById: async (id: string) => { /* ... */ },
  searchItems: async (query: string) => { /* ... */ },
  // ...
};
```

## Convenciones

- Usar async/await
- Manejar errores apropiadamente
- Retornar datos tipados
- Implementar retry logic si es necesario
