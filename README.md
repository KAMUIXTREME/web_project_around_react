# Around the U.S. (React)

Migración a React de la página "Alrededor de los EE.UU.": el perfil de un
explorador y una galería de lugares turísticos de Estados Unidos. Este
sprint se centra en la estructura: convertir el marcado a JSX, dividirlo en
componentes reutilizables y manejar las ventanas emergentes con el estado
de React (`useState`), usando datos ficticios para las tarjetas. La
validación de formularios, el guardado real y el "me gusta" llegarán en un
sprint posterior.

## Funcionalidad de este sprint

- El perfil y las tarjetas (con datos ficticios) se renderizan en la
  página.
- Tres ventanas emergentes —**Editar perfil**, **Cambiar foto de perfil** y
  **Nuevo lugar**— se abren desde sus botones correspondientes y se cierran
  con el botón "X". Todas comparten un mismo componente `Popup`.
- Al hacer clic en la imagen de una tarjeta se abre una cuarta ventana
  emergente (`ImagePopup`) con la foto ampliada; a diferencia de las demás,
  no tiene título.

## Tecnologías y técnicas utilizadas

- **React 19 + TypeScript**, con Vite como herramienta de desarrollo y
  compilación (sin Create React App).
- Componentes funcionales organizados por responsabilidad:
  `Header`, `Footer`, `Main` (con `Card` y la familia `Popup` —
  `Popup`, `NewCard`, `EditProfile`, `EditAvatar`, `ImagePopup`).
  `Popup` es un componente genérico y reutilizable: recibe `title` (opcional),
  `isOpen`, `onClose` y `children`, y son sus hijos los que aportan el
  contenido específico de cada formulario.
- Estado con `useState` en `Main` para controlar qué ventana emergente está
  abierta (`popup: PopupConfig | null`), en vez de buscar elementos con
  `document.querySelector` como en el proyecto POO anterior.
- Tipos compartidos en `src/types/types.ts` (`CardData`, reutilizada del
  proyecto de TypeScript/POO, y `PopupConfig`).
- CSS con metodología BEM, igual que los proyectos anteriores (sin cambios
  en los estilos, solo en cómo se cargan).

## Estructura del proyecto

```
├── src/
│   ├── components/
│   │   ├── App.tsx
│   │   ├── Header/
│   │   │   └── Header.tsx
│   │   ├── Footer/
│   │   │   └── Footer.tsx
│   │   └── Main/
│   │       ├── Main.tsx
│   │       ├── Card/
│   │       │   └── Card.tsx
│   │       └── Popup/
│   │           ├── Popup.tsx
│   │           ├── NewCard/NewCard.tsx
│   │           ├── EditProfile/EditProfile.tsx
│   │           ├── EditAvatar/EditAvatar.tsx
│   │           └── ImagePopup/ImagePopup.tsx
│   ├── types/
│   │   └── types.ts
│   ├── blocks/        # CSS por bloque (BEM), igual que en el proyecto anterior
│   ├── images/
│   ├── vendor/         # fuentes y normalize.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── vite.config.ts      # puerto 3000, como piden los revisores
├── tsconfig*.json
└── package.json
```

## Cómo ejecutar el proyecto

```
npm install
npm run dev
```

Se abrirá automáticamente en `http://localhost:3000`.

Para generar la build de producción:

```
npm run build
npm run preview
```

## Proyecto publicado

[Agrega aquí el enlace a tu proyecto, si lo publicas]
