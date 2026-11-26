# Plan de Trabajo - Tienda en Línea (Web Vanilla)

Basado en los requerimientos de `contexto.txt`, este plan describe las fases para construir una tienda en línea con HTML, CSS y JavaScript puro.

## 1. Estructura base del proyecto
- Crear los archivos principales: `index.html`, `styles.css` y `app.js`.
- Definir la estructura semántica en `index.html` (`<header>`, `<main>`, `<section>` para el catálogo y `<footer>`).

## 2. Header y navegación
- Diseñar el encabezado superior con:
  - Logotipo / nombre de la tienda.
  - Menú de navegación (categorías o enlaces principales, adaptable a móvil).
  - Iconos de **Inicio de sesión** y **Carrito de compras** (con contador de artículos).

## 3. Diseño de tarjetas de producto y Skeleton Loaders
- Maquetar el grid responsivo para el catálogo de productos.
- Crear el diseño de la tarjeta de producto: imagen, nombre, precio y descripción.
- Implementar la versión **Skeleton Loader** de las tarjetas (bloques con animación *shimmer*/pulso) para mostrar mientras se cargan los datos.

## 4. Simulación de carga inicial (Lazy Load)
- Crear un conjunto de datos simulados (al menos 20–30 productos en `app.js` para permitir carga inicial + scroll).
- Al iniciar la página, renderizar primero **10+ Skeleton Loaders**.
- Simular una petición asíncrona (ej. `setTimeout` con `Promise`) que reemplace los skeletons por los primeros **10 productos visibles** con animación `fade-in`.

## 5. Scroll infinito con animación `fade-in`
- Usar `IntersectionObserver` (o evento de scroll) al final del catálogo para detectar cuando el usuario llega abajo.
- Mostrar nuevos Skeleton Loaders temporalmente al dispararse la carga.
- Cargar el siguiente lote de productos aplicando la animación CSS `fade-in` a medida que aparecen.

## 6. Pruebas y verificación
- Verificar que se muestren los Skeleton Loaders antes de la carga inicial y en cada carga por scroll.
- Comprobar la responsividad del header, el grid de productos y la fluidez de las animaciones en el navegador.
