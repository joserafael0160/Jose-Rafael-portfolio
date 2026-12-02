<a id="top"></a>

<h1 align="center"><img src="./public/favicon.svg" width="32" alt="Logo JR"> Portafolio de José Rafael</h1>

<p align="center">
  <a href="https://jose-rafael.pages.dev">
    <img src="https://img.shields.io/badge/live-jose--rafael.pages.dev-6c63ff?style=flat-square" alt="Sitio en vivo">
  </a>
  <img src="https://img.shields.io/badge/Astro-7-FF5D01?logo=astro&logoColor=white&style=flat-square" alt="Astro 7">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white&style=flat-square" alt="TypeScript 6">
  <img src="https://img.shields.io/badge/Bun-1.4-000000?logo=bun&logoColor=white&style=flat-square" alt="Bun 1.4">
  <img src="https://img.shields.io/badge/Cloudflare_Pages-deployed-F38020?logo=cloudflare&logoColor=white&style=flat-square" alt="Desplegado en Cloudflare Pages">
  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="Licencia MIT">
  </a>
</p>

<div align="center">
    <a href="#-acerca-del-proyecto">Acerca del proyecto</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-vista-previa">Vista previa</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-características">Características</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-stack-tecnológico">Stack tecnológico</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-primeros-pasos">Primeros pasos</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-comandos">Comandos</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-despliegue">Despliegue</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-licencia">Licencia</a>
</div>
<br>

> Lee este README en **inglés**: [**README.md**](./README.md)

## 📜 Acerca del proyecto

Mi portafolio personal: un sitio rápido y accesible donde presento mi experiencia, proyectos y stack técnico como **Full-Stack Developer**, **programador competitivo** y **estudiante de Ciencias de la Computación** en MATCOM, Universidad de La Habana.

El contenido refleja mi CV y el README de perfil, con especial atención a los proyectos que estoy construyendo: **NexusTrace**, **Instinct of the Lamb**, **S-MIPS**, **Il Gusto Giusto**, **Anime Maze** y una selección de proyectos de práctica más pequeños.

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## 👀 Vista previa

<h4>Escritorio (1920×1080)</h4>
<img src="./src/assets/images/webp/portfolio-PC.webp" alt="Portafolio en escritorio a 1920×1080">

<h4>Móvil (375×667)</h4>
<img src="./src/assets/images/webp/portfolio-iPhone-SE.webp" alt="Portafolio en iPhone SE a 375×667" width="200">

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## 💬 Características

- **Astro 7 estático**: cero JavaScript por defecto; solo los scripts mínimos para el menú de tema y la navegación con scroll-spy.
- **Tailwind CSS 4 (CSS-first)**: tokens de diseño declarados con `@theme` en `src/styles/global.css`; sin el antiguo `tailwind.config.js`.
- **TypeScript 6 estricto**: componentes, datos y configuración tipados.
- **Contenido alineado con el CV**: experiencia, educación, perfiles de programación competitiva, proyectos destacados y habilidades en archivos versionados.
- **SEO listo**: URL canónica, Open Graph y Twitter/X con imagen 1200×630, JSON-LD `Person`, sitemap y `robots.txt`.
- **Metadatos PWA**: favicon SVG, `site.webmanifest`, iconos de 192/512 px y colores de tema claro/oscuro.
- **Cambio de tema accesible**: modos claro, oscuro y sistema, persistido en `localStorage`, sin parpadeo del tema incorrecto y con menú navegable por teclado.
- **Navegación del lado del cliente**: `ClientRouter` de Astro para transiciones suaves.
- **Accesibilidad**: enlace para saltar al contenido, anillos de foco visibles, `aria-current` en la sección activa, soporte de `prefers-reduced-motion` y landmarks semánticos.
- **Rendimiento**: optimización de imágenes de Astro, carga eager/lazy según la posición, fuentes variables autoalojadas y caché inmutable para assets con hash.
- **Cloudflare Pages**: cabeceras de seguridad (CSP, HSTS, `nosniff`, protección de frames), reglas de caché y redirecciones del CV en `public/_headers` y `public/_redirects`.

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## 🧰 Stack tecnológico

| Capa             | Tecnología                                                                     |
| ---------------- | ------------------------------------------------------------------------------ |
| Framework        | [Astro 7](https://astro.build) (salida estática)                               |
| Estilos          | [Tailwind CSS 4](https://tailwindcss.com) + `@tailwindcss/vite`                |
| Lenguaje         | [TypeScript 6](https://www.typescriptlang.org) (estricto)                      |
| Runtime / gestor | [Bun 1.4](https://bun.sh)                                                      |
| Fuentes          | [Inter Variable](https://fontsource.org/fonts/inter) + JetBrains Mono Variable |
| Linting          | ESLint 10, `typescript-eslint`, `eslint-plugin-astro`                          |
| Formateo         | Prettier 3 + `prettier-plugin-astro`                                           |
| SEO              | `@astrojs/sitemap`, Open Graph, Twitter/X, JSON-LD                             |
| Despliegue       | [Cloudflare Pages](https://pages.cloudflare.com) + Wrangler                    |
| Lockfile         | `bun.lock`                                                                     |

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## 🚀 Primeros pasos

### Requisitos

- **Node.js** `>= 22.23.4` (requerido por Astro 7)
- **Bun** `>= 1.4.5` (runtime y gestor de paquetes recomendado)

```bash
node --version
bun --version
```

### Instalar y ejecutar

```bash
git clone https://github.com/joserafael0160/Jose-Rafael-portfolio.git
cd Jose-Rafael-portfolio
bun install
bun run dev
```

El servidor de desarrollo arranca en <http://localhost:4321>.

El proyecto usa el lockfile de Bun. Si prefieres npm, puedes ejecutar `npm install`, pero `bun install` es la ruta soportada.

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## 🧞 Comandos

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando                | Acción                                                 |
| ---------------------- | ------------------------------------------------------ |
| `bun run dev`          | Inicia el servidor de desarrollo en `localhost:4321`   |
| `bun run build`        | Valida iconos, verifica tipos y construye en `./dist/` |
| `bun run preview`      | Previsualiza la build de producción localmente         |
| `bun run check`        | Valida iconos y ejecuta `astro check`                  |
| `bun run check:icons`  | Verifica el contrato de los componentes de iconos      |
| `bun run lint`         | Analiza el proyecto con ESLint                         |
| `bun run lint:fix`     | Analiza y corrige automáticamente                      |
| `bun run format`       | Formatea con Prettier                                  |
| `bun run format:check` | Comprueba el formato sin escribir                      |
| `bun run deploy`       | Construye y despliega en Cloudflare Pages con Wrangler |
| `bun run clean`        | Elimina `dist/` y `.astro/`                            |

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## 📁 Estructura del proyecto

```text
.
├── public/                  # Archivos estáticos copiados tal cual
│   ├── assets/              # CV, favicons, imagen OG
│   ├── .well-known/         # security.txt
│   ├── _headers             # Cabeceras de seguridad/caché de Cloudflare Pages
│   ├── _redirects           # Redirecciones de Cloudflare Pages
│   ├── favicon.svg
│   ├── robots.txt
│   └── site.webmanifest
├── scripts/
│   └── check-icons.mjs      # Valida el contrato de los componentes de iconos
├── src/
│   ├── assets/images/       # Capturas de proyectos y retrato
│   ├── components/
│   │   ├── icons/           # Componentes Astro de iconos SVG
│   │   ├── layout/          # Header, Footer y ThemeToggle
│   │   ├── sections/        # Hero, Experience, Projects y Skills
│   │   └── ui/              # Badge, LinkButton, SectionContainer, SocialPill
│   ├── data/
│   │   ├── cv.ts            # Experiencia, educación y perfiles competitivos
│   │   ├── projects.ts      # Proyectos y iconos de tecnologías
│   │   ├── site.ts          # Metadatos y redes sociales
│   │   └── skills.ts        # Grupos de habilidades e iconos
│   ├── layouts/Layout.astro # SEO, JSON-LD, PWA y arranque del tema
│   ├── pages/index.astro    # Composición de la página única
│   └── styles/global.css    # Tema de Tailwind 4, fuentes y estilos base
├── astro.config.mjs
├── eslint.config.js
├── .prettierrc.json
└── package.json
```

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## ☁️ Despliegue

El sitio está desplegado en **Cloudflare Pages** en <https://jose-rafael.pages.dev>.

### Cloudflare Pages (integración con Git)

| Ajuste            | Valor                                      |
| ----------------- | ------------------------------------------ |
| Framework         | Astro                                      |
| Comando de build  | `bun run build`                            |
| Directorio salida | `dist`                                     |
| Versión de Node   | `24` (o `22.23.4`) mediante `NODE_VERSION` |
| Versión de Bun    | `1.4.5` (opcional, `BUN_VERSION`)          |

Cada push a la rama de producción dispara una nueva build. `public/_headers` y `public/_redirects` se copian a `dist/` y Cloudflare Pages los aplica automáticamente.

### Despliegue manual

```bash
bunx wrangler login   # una sola vez
bun run deploy
```

El script `deploy` ejecuta:

```bash
bun run build
bunx wrangler pages deploy dist --project-name jose-rafael
```

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## ✍️ Mantenimiento del contenido

- **Metadatos y redes sociales**: `src/data/site.ts`
- **Experiencia, educación y perfiles competitivos**: `src/data/cv.ts`
- **Proyectos destacados y secundarios**: `src/data/projects.ts`
- **Habilidades**: `src/data/skills.ts`
- **Componentes de iconos**: `src/components/icons/` (ejecuta `bun run check:icons` al añadir uno)
- **Accesibilidad de iconos**: los iconos son decorativos por defecto; pasa `aria-hidden={false}` con `role="img"` y `aria-label` si un icono tiene significado por sí solo
- **SEO / PWA**: `src/layouts/Layout.astro` y `public/site.webmanifest`
- **PDF del CV**: `public/assets/CV/CV-Jose_Rafael-en.pdf`

Mantén estos archivos sincronizados con el CV y el README de perfil cuando cambie cualquiera de ellos.

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## 🤝 Contribuciones

Este es un portafolio personal, así que las solicitudes de funcionalidades no son el foco principal. Los reportes de errores, problemas de accesibilidad y sugerencias son bienvenidos:

1. Abre un issue describiendo el problema.
2. Haz un fork del repositorio y crea una rama.
3. Envía un pull request con un cambio acotado.

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## 📄 Licencia

Distribuido bajo la **licencia MIT**. Consulta [`LICENSE`](./LICENSE) para más detalles.

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>

## 💜 Apoyo

Si este proyecto te resultó útil o inspirador, considera darle una ⭐ en GitHub. También puedes escribirme a [joserafaelperezrivero113@gmail.com](mailto:joserafaelperezrivero113@gmail.com) o conectar conmigo en [LinkedIn](https://www.linkedin.com/in/joserafael016/).

<p align="right">(<a href="#top">Volver al inicio 🔝</a>)</p>
