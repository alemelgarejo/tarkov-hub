# Utils

Funciones de utilidad y helpers.

## Utilidades Planificadas

- `format.ts` - Formateo de números, monedas, etc.
- `validation.ts` - Validaciones
- `constants.ts` - Constantes de la aplicación
- `helpers.ts` - Funciones helper generales

## Ejemplos

```typescript
// format.ts
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'RUB',
  }).format(price);
};

// constants.ts
export const API_BASE_URL = 'https://api.tarkov.dev/graphql';
export const CACHE_DURATION = 1000 * 60 * 60; // 1 hour
```

## Convenciones

- Funciones puras cuando sea posible
- Funciones pequeñas y enfocadas
- Documentar funciones complejas
- Usar TypeScript
