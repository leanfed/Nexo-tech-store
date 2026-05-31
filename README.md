# NexoTech Store

Tienda online de tecnología desarrollada por **Federico Sosa**.

NexoTech Store es un e-commerce frontend orientado a productos tecnológicos como notebooks, monitores, periféricos, accesorios y componentes. La aplicación está construida con HTML, CSS y JavaScript, con una estructura simple y fácil de mantener.

## Características

- Catálogo de productos tecnológicos.
- Imágenes locales para los productos.
- Búsqueda por nombre, marca o categoría.
- Filtros por categoría.
- Página de detalle de producto.
- Carrito de compras funcional.
- Simulación de finalización de compra.
- Panel de administración.
- Alta, edición y eliminación de productos.
- Restauración del catálogo inicial.
- Persistencia de datos con LocalStorage.
- Diseño responsive para desktop, tablet y mobile.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- LocalStorage
- Responsive Design

## Acceso administrador

Credenciales de prueba:

```text
Email: admin@nexotech.com
Contraseña: admin123
```

El login es una simulación del lado del frontend. No representa un sistema de autenticación real para producción.

## Cómo ejecutar el proyecto

Opción simple:

1. Descargar o clonar el repositorio.
2. Abrir `index.html` en el navegador.

Opción recomendada en VS Code:

1. Instalar la extensión **Live Server**.
2. Abrir la carpeta del proyecto.
3. Clic derecho sobre `index.html`.
4. Seleccionar **Open with Live Server**.

## Estructura del proyecto

```text
nexo-tech-store/
│
├── index.html
├── producto.html
├── admin.html
│
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   │   ├── favicon.svg
│   │   └── products/
│   │       └── imágenes del catálogo
│   └── js/
│       ├── data.js
│       ├── store.js
│       ├── app.js
│       ├── producto.js
│       └── admin.js
│
├── package.json
├── README.md
└── .gitignore
```

## Publicación

El sitio puede publicarse en GitHub Pages porque no depende de un backend real. Los datos se manejan en el navegador mediante LocalStorage.

## Autor

**Federico Sosa**
