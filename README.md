# CV web — Edgar Ronald Vega Montaño

Currículum vitae profesional en formato web, con estética tecnológica oscura (azul marino / grafito con acentos cyan), diseño responsive y versión imprimible.

**Sitio publicado:** https://vegattnett.github.io/cv/

## Contenido

- **Perfil profesional** — control de flujos de información operativa y administrativa en el sector agroindustrial.
- **Experiencia profesional** — 8 roles (2006 — Actualidad) en VegaTronic AgTech, Río Victoria - PESO, Agrícola IRABEI, Tracer-IT, Intagro, Río Victoria y Sogima (Sofía).
- **Conocimientos técnicos** — gestión de datos, Business Intelligence (Power BI, Excel Avanzado, VBA) y sistemas GIS / agricultura digital.
- **Formación académica y certificaciones** — títulos técnicos, certificación en Business Intelligence y Power BI, y cursos complementarios.
- **Habilidades, idiomas e información adicional**.
- **Contacto** — teléfono, correos, ubicación y WhatsApp.

## Estructura

```text
.
├── index.html              # Página única del CV
├── assets/
│   ├── css/
│   │   ├── main.css        # Tokens, base, cabecera, hero y pie
│   │   ├── sections.css    # Rejilla del CV, secciones y tarjetas
│   │   └── print.css       # Estilos de impresión / exportación a PDF
│   ├── js/
│   │   └── main.js         # Menú móvil, scrollspy, progreso y animaciones
│   └── img/
│       └── edgar.jpg       # Fotografía de perfil
├── 5.jpg                   # Fotografía original
├── .gitignore              # Excluye cv-Edgar.pdf
└── README.md
```

## Características

- HTML, CSS y JavaScript puros (sin dependencias ni frameworks).
- Tipografías **Space Grotesk** (títulos) e **Inter** (texto) desde Google Fonts, con fuentes de respaldo del sistema.
- Iconografía SVG propia incluida en `index.html`.
- Menú responsive, barra de progreso de lectura, enlace de navegación activo y animaciones de revelado con `IntersectionObserver`.
- Accesibilidad: enlace «Saltar al contenido», etiquetas ARIA, foco visible y respeto a `prefers-reduced-motion`.
- Botón **Imprimir / Descargar CV** con hoja de estilos optimizada para A4.
- Metadatos SEO, Open Graph y datos estructurados `schema.org`.

## Editar y publicar

1. Edita el contenido directamente en `index.html` (o los estilos en `assets/css/`).
2. Comprueba los cambios abriendo `index.html` en el navegador.
3. Publica en GitHub Pages:

```bash
git add .
git commit -m "Actualizar contenido del CV"
git push origin main
```

GitHub Pages sirve automáticamente la rama `main` desde la carpeta raíz.
