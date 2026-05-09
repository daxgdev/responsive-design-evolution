# 🌐 Evolución del Diseño Web Responsivo

> Taller interactivo que recorre la historia y evolución de las técnicas de maquetación web, desde los diseños fijos de los años 90 hasta las soluciones modernas con CSS Grid y Container Queries.

**Grupo 1C**

---

## 📋 Descripción

Este proyecto es una página web educativa e interactiva que presenta, explica y demuestra las principales técnicas de diseño responsivo en la web. Cada sección incluye una descripción de la técnica, un ejemplo visual en vivo y un bloque de código CSS ilustrativo.

---

## 🚀 Técnicas cubiertas

| Sección | Técnica | Descripción |
|---|---|---|
| 📐 **Diseño Fijo** | `width: 960px` | Ancho fijo en píxeles, característico de los años 90 |
| 💧 **Diseño Fluido** | `width: 100%` | Uso de unidades relativas para adaptarse al navegador |
| 📏 **Diseño Adaptativo** | `@media` queries | Breakpoints definidos para anchos específicos |
| 📱 **Diseño Responsivo** | CSS Grid + `auto-fill` | Layouts que se adaptan fluidamente a cualquier pantalla |
| 🔲 **Floats** | `float: left/right` | Técnica clásica de maquetación con flotantes |
| 🏗️ **Flexbox** | `display: flex` | Layout unidimensional moderno y flexible |
| 🗂️ **Grid + Container Queries** | `display: grid` + `@container` | Layout bidimensional con estilos basados en el tamaño del contenedor |

---

## 🛠️ Tecnologías utilizadas

- **HTML5** — Estructura semántica (`<header>`, `<nav>`, `<main>`, `<section>`)
- **CSS3** — Variables CSS, Flexbox, Grid, Media Queries, Container Queries, animaciones con `@keyframes`
- **JavaScript (ES Modules)** — Navegación entre secciones con `addEventListener`

---

## 📁 Estructura del proyecto

```
📦 proyecto/
├── 📄 index.html       # Estructura principal y contenido
├── 🎨 styles.css       # Todos los estilos del proyecto
├── ⚙️ script.js        # Lógica de navegación entre tabs
├── 🔧 utils.js         # Utilidades: selectores $() y $all()
└── 🖼️ img/             # Imágenes del proyecto
```

---

## ✨ Características

- **Navegación por pestañas** — Menú interactivo que muestra y oculta secciones con animación de entrada (`translateY` + `opacity`).
- **Menú hamburguesa** — Visible en pantallas menores a 1024px, con animación de apertura en forma de "X".
- **Container Queries** — La sección de Grid cambia de color según el ancho del contenedor, no de la ventana.
- **Ejemplos de código en vivo** — Cada sección incluye el CSS relevante mostrado con `<pre><code>`.
- **Diseño responsive** — La interfaz se adapta a dispositivos móviles y de escritorio.

---

## ▶️ Cómo ejecutar

Por ser un proyecto de HTML, CSS y JS puro, **no requiere instalación ni dependencias**.

1. Clona el repositorio:
   ```bash
   git clone https://github.com/daxgdev/responsive-design-evolution.git
   ```
2. Abre el archivo `index.html` en tu navegador, o usa una extensión como **Live Server** en VS Code para una mejor experiencia de desarrollo.

---

## 👥 Equipo

Desarrollado como parte de un taller universitario por el **Grupo 1C**.
