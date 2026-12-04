# RutaLink

Aplicación web B2B de logística y transporte desarrollada con React y Vite para el trabajo práctico final del curso de Frontend.

## Descripción

RutaLink permite que una empresa publique cargas para que los transportistas puedan encontrarlas. La aplicación incluye un panel general, una bolsa de cargas con búsqueda y filtros, el detalle de cada carga, un formulario para publicar nuevas cargas y una página para actualizar el estado de las operaciones.

No utiliza backend ni base de datos. Las cargas se cargan desde datos de prueba locales y los cambios se guardan en el `localStorage` del navegador.

## Objetivo

Demostrar el uso de los conceptos trabajados durante el curso:

- Componentes reutilizables y estructura clara en React.
- Estados con `useState`.
- Contexto global con React Context para compartir las cargas.
- Enrutamiento con `react-router-dom`.
- Parámetros de búsqueda con `useSearchParams` para filtrar cargas.
- Formularios controlados con validaciones básicas.
- Diseño responsivo adaptable a móviles, tablets y computadoras.
- Accesibilidad básica: HTML semántico, etiquetas en formularios, buen contraste y foco visible.

## Tecnologías utilizadas

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [React Router DOM 7](https://reactrouter.com/)
- [Lucide React](https://lucide.dev/) para los íconos
- CSS puro con Flexbox, Grid y media queries
- `localStorage` para simular la persistencia de datos

## Instalación y ejecución

Requisitos: Node.js 20 o superior y npm.

```bash
npm install
npm run dev
```

La aplicación se abre por defecto en `http://localhost:5173`.

### Scripts disponibles

```bash
npm run dev      # inicia el servidor de desarrollo
npm run build    # genera la versión de producción en dist/
npm run preview  # previsualiza la versión de producción
npm run lint     # ejecuta el linter
```

## Funcionalidades

- **Dashboard:** resumen de actividad y últimas cargas publicadas.
- **Bolsa de cargas:** listado de cargas con búsqueda por origen, destino, mercadería, empresa o ID, y filtro por estado. Los filtros quedan reflejados en la URL mediante parámetros de búsqueda (`?q=...&estado=...`).
- **Detalle de carga:** ruta de la carga, datos de la mercadería, vehículo, peso, empresa y descripción.
- **Publicar carga:** formulario controlado con validaciones; al enviarlo, la carga se agrega al contexto y se muestra su detalle.
- **Mis operaciones:** resumen por estado y cambio de estado de cada carga. Los cambios se guardan en el navegador.
- **Navegación:** rutas para todas las páginas, breadcrumb dinámico y página 404.
- **Menú móvil:** botón hamburguesa en el navbar hasta 700 px, con panel lateral, overlay y cierre mediante botón o tecla Escape.

## Rutas principales

| Ruta | Página |
| --- | --- |
| `/` | Dashboard |
| `/cargas` | Bolsa de cargas |
| `/cargas/nueva` | Publicar carga |
| `/cargas/:id` | Detalle de una carga |
| `/operaciones` | Mis operaciones |

## Estructura del proyecto

```text
src/
├── components/     Componentes reutilizables (Navbar, Sidebar, StatCard, LoadStatusBadge)
├── context/        LoadsContext con el estado global de las cargas
├── data/           Datos de prueba locales
├── pages/          Páginas de la aplicación
├── utils/          Funciones auxiliares para fechas
├── App.jsx         Rutas y layout general
├── index.css       Estilos de la aplicación
└── main.jsx        Punto de entrada de React
```

## Datos de prueba

Las cargas iniciales están en `src/data/mockData.js`. Las cargas publicadas y los cambios de estado se guardan con la clave `rutalink-loads` en `localStorage`.

Para volver a los datos iniciales, se puede ejecutar en la consola del navegador:

```js
localStorage.removeItem("rutalink-loads");
location.reload();
```

## Despliegue en Vercel

El proyecto incluye un archivo `vercel.json` con una reescritura hacia `index.html`, necesaria para que las rutas de React Router funcionen al recargar o entrar directamente a una URL como `/cargas/RL-001`.

Pasos para desplegar:

1. Subir el proyecto a un repositorio de GitHub.
2. Entrar a [Vercel](https://vercel.com/) y elegir **Add New → Project**.
3. Importar el repositorio.
4. Mantener la configuración detectada automáticamente:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Presionar **Deploy**.

También se puede desplegar desde la terminal con Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Dificultades encontradas

- **Persistencia sin backend:** se resolvió con `localStorage` dentro del contexto, contemplando el caso de datos guardados previamente.
- **Filtros y URL:** fue necesario sincronizar los filtros con `useSearchParams` para que la búsqueda sea compartible y se conserve al recargar.
- **Tablas en pantallas chicas:** las tablas del dashboard y de operaciones usan un contenedor con desplazamiento horizontal para evitar que toda la página se desborde.
- **Fechas:** se unificó el formato de las fechas en una función auxiliar para mostrar `dd/mm/aaaa` a partir del valor de los inputs `date`.

## Autor

Trabajo práctico final del curso de Frontend.
