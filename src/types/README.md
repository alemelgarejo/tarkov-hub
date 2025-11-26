# Types

Definiciones de tipos TypeScript para la aplicación.

## Tipos Planificados

- `item.types.ts` - Tipos para items
- `quest.types.ts` - Tipos para quests
- `map.types.ts` - Tipos para mapas
- `weapon.types.ts` - Tipos para armas
- `ammo.types.ts` - Tipos para munición
- `trader.types.ts` - Tipos para traders
- `api.types.ts` - Tipos de respuestas de API

## Ejemplo

```typescript
// item.types.ts
export interface Item {
  id: string;
  name: string;
  shortName: string;
  description: string;
  basePrice: number;
  weight: number;
  width: number;
  height: number;
  iconLink: string;
  imageLink: string;
  category: ItemCategory;
  types: ItemType[];
}

export enum ItemCategory {
  Weapon = 'weapon',
  Ammo = 'ammo',
  Armor = 'armor',
  // ...
}
```

## Convenciones

- Usar interfaces para objetos
- Usar enums para valores fijos
- Usar type para uniones y aliases
- Exportar todos los tipos
- Documentar tipos complejos
