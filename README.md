# React UI Components

Colección de componentes reutilizables en **React + CSS puro** para armar landing pages modernas de marcas, estudios creativos y pequeños negocios. Sin librerías de estilos: todo se personaliza desde un solo archivo de variables.

![Vista previa](./preview.png)

## ✨ Componentes

| Componente | Para qué sirve |
| --- | --- |
| `Navbar` | Barra de navegación fija con menú móvil animado |
| `Hero` | Sección principal con título, botones y cifras |
| `Button` | Botón o enlace en variantes `primary`, `secondary`, `ghost` y tres tamaños |
| `Badge` | Etiqueta de estado o categoría, con punto animado opcional |
| `FeatureCard` | Tarjeta para servicios o beneficios |
| `PricingCard` | Tarjeta de plan/precio, con versión destacada |
| `Testimonial` | Cita de cliente con avatar o iniciales |
| `Input` | Campo de formulario (input o textarea) con ayuda y error |
| `Modal` | Ventana modal accesible basada en `<dialog>` |
| `Footer` | Pie de página con columnas de enlaces |

## 🚀 Cómo usarlo

```bash
git clone https://github.com/giuliana2003gg-jpg/react-ui-components.git
cd react-ui-components
npm install
npm run dev
```

Abre `http://localhost:5173` para ver la página demo con todos los componentes.

## 🧩 Ejemplo

```jsx
import { Hero, Button } from './components';

<Hero
  eyebrow="Agenda abierta"
  title={<>Marcas que se ven <em>bien</em>.</>}
  subtitle="Diseño, contenido y anuncios."
  actions={<Button icon="→">Quiero cotizar</Button>}
  stats={[{ value: '+40', label: 'marcas' }]}
/>
```

## 🎨 Personalizar la marca

Todos los colores, tipografías, espacios, radios y sombras viven en [`src/styles/tokens.css`](./src/styles/tokens.css). Cambia por ejemplo:

```css
:root {
  --color-accent: #ff5a36;     /* color principal */
  --font-display: 'Instrument Serif', serif;
  --radius-lg: 24px;
}
```

y todos los componentes se actualizan solos.

## 📁 Estructura

```
src/
├── components/     # Cada componente con su .jsx y su .css
│   └── index.js    # Exporta todos los componentes
├── styles/
│   ├── tokens.css  # Variables de diseño
│   └── base.css    # Reset y estilos globales
├── App.jsx         # Página demo
└── main.jsx
```

## ♿ Accesibilidad

- Navegación por teclado con foco visible
- `aria-*` en menú móvil, campos de formulario y modal
- Respeta `prefers-reduced-motion`

## 📄 Licencia

[MIT](./LICENSE) © Giuliana Guillén — Ctrl+S
