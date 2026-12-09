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

```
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


## Dificultades encontradas

- **Filtros y URL:** fue necesario sincronizar los filtros con `useSearchParams` para que la búsqueda sea compartible y se conserve al recargar.
- **Tablas en pantallas chicas:** las tablas del dashboard y de operaciones usan un contenedor con desplazamiento horizontal para evitar que toda la página se desborde.
- **Fechas:** se unificó el formato de las fechas en una función auxiliar para mostrar `dd/mm/aaaa` a partir del valor de los inputs `date`.


