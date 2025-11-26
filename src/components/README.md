# Components

Esta carpeta contiene todos los componentes reutilizables de React.

## Estructura Sugerida

```
components/
├── common/              # Componentes genéricos reutilizables
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   ├── Modal.tsx
│   └── ...
├── layout/              # Componentes de layout
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── Footer.tsx
│   └── ...
├── items/               # Componentes específicos de items
│   ├── ItemCard.tsx
│   ├── ItemList.tsx
│   ├── ItemDetails.tsx
│   └── ...
├── quests/              # Componentes de quests
│   ├── QuestCard.tsx
│   ├── QuestList.tsx
│   └── ...
├── maps/                # Componentes de mapas
│   └── ...
└── weapons/             # Componentes de armas
    └── ...
```

## Convenciones

- Un componente por archivo
- Usar TypeScript con tipos explícitos
- Usar Tailwind CSS para estilos
- Componentes deben ser lo más genéricos y reutilizables posible
- Exportar con `export default`
