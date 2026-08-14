# Fénix

Landing page de un club / festival de música electrónica. Una sola pantalla, pensada para transmitir la marca, mostrar el line-up y convertir visitas en reservas.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## Qué es

**Fénix** es un sitio one-page para un evento de música electrónica. El objetivo no es un CMS: es una pieza de front-end con identidad visual fuerte, navegación clara y un flujo corto hasta el contacto.

Sirve como base de un producto real (tickets, reservas, lineup) y como muestra de cómo armo UI, componentes y un design system chico en React.

## Qué incluye

- Header fijo con menú responsive y CTA de tickets
- Hero a pantalla completa con identidad de marca
- Secciones: nosotros, experiencia, tickets, line-up, novedades, sponsors y contacto
- Line-up con carrusel de artistas
- Formulario de contacto con validación nativa del navegador
- Paleta, tipografías y tokens definidos en CSS (Tailwind v4)

## Stack

| Capa | Tecnología |
| --- | --- |
| UI | React 19 |
| Lenguaje | TypeScript (strict) |
| Bundler | Vite 7 |
| Estilos | Tailwind CSS 4 + plugin oficial `@tailwindcss/vite` |
| Fuentes | Oswald (títulos) y Montserrat (cuerpo) |

Sin backend por ahora: el contenido vive en `src/data.ts` y el formulario no persiste datos. Es intencional, para mantener el foco en la interfaz.

## Cómo correrlo

Requisitos: Node.js 18+.

```bash
npm install
npm run dev
```

Otros scripts:

```bash
npm run build     # typecheck + build de producción
npm run preview   # sirve el build
npm run lint      # ESLint
```

## Estructura

```text
src/
├── App.tsx                 # composición de la landing
├── data.ts                 # copy, artistas, tickets, novedades
├── index.css               # tokens de color y tipografía
└── components/
    ├── Header.tsx
    ├── Hero.tsx
    ├── About.tsx
    ├── Features.tsx
    ├── Tickets.tsx
    ├── Lineup.tsx
    ├── News.tsx
    ├── Sponsors.tsx
    ├── Contact.tsx
    └── Footer.tsx
```

Los componentes son de presentación. El contenido editable está centralizado en `data.ts`, así se puede cambiar textos, precios o artistas sin tocar el layout.

## Identidad visual

| Token | Hex | Uso |
| --- | --- | --- |
| Navy | `#161721` | fondo |
| Purple | `#301D55` | bloques y tarjetas |
| Cyan | `#03C1CF` | acentos, CTA, hover |
| Orchid | `#BE61B9` | detalles y etiquetas |
| White | `#FFFFFF` | texto |

## Decisiones de diseño

- **One-page con anclas**, no un router: el recorrido es lineal y el CTA siempre está a un scroll.
- **Datos separados de la UI**, para que el sitio se pueda adaptar a otro evento sin reescribir componentes.
- **Tailwind v4 con tema en CSS**, en lugar de un `tailwind.config` clásico: los colores de marca son tokens reutilizables (`bg-navy`, `text-cyan`, `font-display`).
- **Responsive primero en el header**: navegación completa en desktop, menú hamburguesa en mobile, un solo botón de tickets.

## Próximos pasos

Si el proyecto sigue, lo natural sería:

1. Conectar el formulario a un backend o servicio de mail
2. Checkout real de tickets
3. CMS o panel para lineup y fechas
4. Tests de componentes y de accesibilidad

## Licencia

Uso privado / portfolio. El contenido de la landing es de demostración.
