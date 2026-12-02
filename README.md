<a id="top"></a>

<h1 align="center"><img src="./public/favicon.svg" width="32" alt="JR logo"> José Rafael's portfolio</h1>

<p align="center">
  <a href="https://jose-rafael.pages.dev">
    <img src="https://img.shields.io/badge/live-jose--rafael.pages.dev-6c63ff?style=flat-square" alt="Live site">
  </a>
  <img src="https://img.shields.io/badge/Astro-7-FF5D01?logo=astro&logoColor=white&style=flat-square" alt="Astro 7">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white&style=flat-square" alt="TypeScript 6">
  <img src="https://img.shields.io/badge/Bun-1.4-000000?logo=bun&logoColor=white&style=flat-square" alt="Bun 1.4">
  <img src="https://img.shields.io/badge/Cloudflare_Pages-deployed-F38020?logo=cloudflare&logoColor=white&style=flat-square" alt="Deployed on Cloudflare Pages">
  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="MIT License">
  </a>
</p>

<div align="center">
    <a href="#-about">About</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-preview">Preview</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-features">Features</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-stack">Stack</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-getting-started">Getting Started</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-commands">Commands</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-deployment">Deployment</a>
    <span>&nbsp;✦&nbsp;</span>
    <a href="#-license">License</a>
</div>
<br>

> Read this README in **Spanish**: [**README.es.md**](./README.es.md)

## 📜 About

My personal portfolio: a fast, accessible website where I present my experience, projects and technical stack as a **Full-Stack Developer**, **Competitive Programmer** and **Computer Science student** at MATCOM, University of Havana.

The content mirrors my CV and profile README, with a focus on the projects I am actually building: **NexusTrace**, **Instinct of the Lamb**, **S-MIPS**, **Il Gusto Giusto**, **Anime Maze** and a selection of smaller practice projects.

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## 👀 Preview

<h4>Desktop (1920×1080)</h4>
<img src="./src/assets/images/webp/portfolio-PC.webp" alt="Portfolio on desktop at 1920×1080">

<h4>Mobile (375×667)</h4>
<img src="./src/assets/images/webp/portfolio-iPhone-SE.webp" alt="Portfolio on iPhone SE at 375×667" width="200">

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## 💬 Features

- **Static-first Astro 7**: zero JavaScript by default, with only the small scripts needed for the theme menu and scroll-spy navigation.
- **Tailwind CSS 4 (CSS-first)**: design tokens declared with `@theme` in `src/styles/global.css`; no legacy `tailwind.config.js`.
- **Strict TypeScript 6**: typed components, data and configuration.
- **Content aligned with the CV**: experience, education, competitive programming profiles, featured projects and skills live in versioned data files.
- **SEO ready**: canonical URL, Open Graph and Twitter/X cards with a generated 1200×630 image, `Person` JSON-LD, sitemap and `robots.txt`.
- **PWA metadata**: SVG favicon, `site.webmanifest`, 192/512 px icons and light/dark theme colors.
- **Accessible theme switching**: light, dark and system modes, persisted in `localStorage`, with no flash of the wrong theme and a keyboard-friendly menu.
- **Client-side navigation**: Astro's `ClientRouter` for smooth page transitions.
- **Accessibility**: skip link, visible focus rings, `aria-current` on the active section, `prefers-reduced-motion` support and semantic landmarks.
- **Performance**: Astro image optimization, eager/lazy loading strategy, self-hosted variable fonts and immutable caching for hashed assets.
- **Cloudflare Pages**: security headers (CSP, HSTS, `nosniff`, frame protection), cache rules and CV redirects in `public/_headers` and `public/_redirects`.

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## 🧰 Stack

| Layer            | Technology                                                                     |
| ---------------- | ------------------------------------------------------------------------------ |
| Framework        | [Astro 7](https://astro.build) (static output)                                 |
| Styling          | [Tailwind CSS 4](https://tailwindcss.com) + `@tailwindcss/vite`                |
| Language         | [TypeScript 6](https://www.typescriptlang.org) (strict)                        |
| Runtime / PM     | [Bun 1.4](https://bun.sh)                                                      |
| Fonts            | [Inter Variable](https://fontsource.org/fonts/inter) + JetBrains Mono Variable |
| Linting          | ESLint 10, `typescript-eslint`, `eslint-plugin-astro`                          |
| Formatting       | Prettier 3 + `prettier-plugin-astro`                                           |
| SEO              | `@astrojs/sitemap`, Open Graph, Twitter/X, JSON-LD                             |
| Deployment       | [Cloudflare Pages](https://pages.cloudflare.com) + Wrangler                    |
| Package lockfile | `bun.lock`                                                                     |

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## 🚀 Getting Started

### Prerequisites

- **Node.js** `>= 22.23.4` (required by Astro 7)
- **Bun** `>= 1.4.5` (recommended runtime and package manager)

```bash
node --version
bun --version
```

### Install and run

```bash
git clone https://github.com/joserafael0160/Jose-Rafael-portfolio.git
cd Jose-Rafael-portfolio
bun install
bun run dev
```

The dev server starts at <http://localhost:4321>.

The project uses the Bun lockfile. If you prefer npm, run `npm install`, but `bun install` is the supported path.

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## 🧞 Commands

All commands are run from the project root:

| Command                | Action                                             |
| ---------------------- | -------------------------------------------------- |
| `bun run dev`          | Start the dev server at `localhost:4321`           |
| `bun run build`        | Validate icons, type-check and build to `./dist/`  |
| `bun run preview`      | Preview the production build locally               |
| `bun run check`        | Validate icons and run `astro check`               |
| `bun run check:icons`  | Verify the Astro icon component contract           |
| `bun run lint`         | Lint the project with ESLint                       |
| `bun run lint:fix`     | Lint and auto-fix                                  |
| `bun run format`       | Format with Prettier                               |
| `bun run format:check` | Check formatting without writing                   |
| `bun run deploy`       | Build and deploy to Cloudflare Pages with Wrangler |
| `bun run clean`        | Remove `dist/` and `.astro/`                       |

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## 📁 Project Structure

```text
.
├── public/                  # Static files copied as-is
│   ├── assets/              # CV, favicons, OG image
│   ├── .well-known/         # security.txt
│   ├── _headers             # Cloudflare Pages security/cache headers
│   ├── _redirects           # Cloudflare Pages redirects
│   ├── favicon.svg
│   ├── robots.txt
│   └── site.webmanifest
├── scripts/
│   └── check-icons.mjs      # Validates the icon component contract
├── src/
│   ├── assets/images/       # Project screenshots and portrait
│   ├── components/
│   │   ├── icons/           # Astro SVG icon components
│   │   ├── layout/          # Header, Footer and ThemeToggle
│   │   ├── sections/        # Hero, Experience, Projects and Skills
│   │   └── ui/              # Badge, LinkButton, SectionContainer, SocialPill
│   ├── data/
│   │   ├── cv.ts            # Experience, education and competitive profiles
│   │   ├── projects.ts      # Featured/secondary projects and tag icons
│   │   ├── site.ts          # Site metadata and social links
│   │   └── skills.ts        # Skill groups and icons
│   ├── layouts/Layout.astro # SEO, JSON-LD, PWA and theme bootstrap
│   ├── pages/index.astro    # Single-page composition
│   └── styles/global.css    # Tailwind 4 theme, fonts and base styles
├── astro.config.mjs
├── eslint.config.js
├── .prettierrc.json
└── package.json
```

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## ☁️ Deployment

The site is deployed on **Cloudflare Pages** at <https://jose-rafael.pages.dev>.

### Cloudflare Pages (Git integration)

| Setting          | Value                                  |
| ---------------- | -------------------------------------- |
| Framework        | Astro                                  |
| Build command    | `bun run build`                        |
| Output directory | `dist`                                 |
| Node version     | `24` (or `22.23.4`) via `NODE_VERSION` |
| Bun version      | `1.4.5` (optional `BUN_VERSION`)       |

Every push to the production branch triggers a new build. `public/_headers` and `public/_redirects` are copied into `dist/` and applied by Cloudflare Pages automatically.

### Manual deploy

```bash
bunx wrangler login   # once
bun run deploy
```

The `deploy` script runs:

```bash
bun run build
bunx wrangler pages deploy dist --project-name jose-rafael
```

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## ✍️ Content Maintenance

- **Site metadata and social links**: `src/data/site.ts`
- **Experience, education and competitive profiles**: `src/data/cv.ts`
- **Featured and secondary projects**: `src/data/projects.ts`
- **Skills**: `src/data/skills.ts`
- **Icon components**: `src/components/icons/` (run `bun run check:icons` after adding one)
- **Icon accessibility**: icons are decorative by default; pass `aria-hidden={false}` with `role="img"` and `aria-label` if an icon conveys standalone meaning
- **SEO / PWA**: `src/layouts/Layout.astro` and `public/site.webmanifest`
- **CV PDF**: `public/assets/CV/CV-Jose_Rafael-en.pdf`

Keep these files in sync with the CV and the profile README when either changes.

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## 🤝 Contributions

This is a personal portfolio, so feature requests are not the main focus. Bug reports, accessibility issues and suggestions are welcome:

1. Open an issue describing the problem.
2. Fork the repository and create a branch.
3. Submit a pull request with a focused change.

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for details.

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>

## 💜 Support

If you found this project useful or inspiring, consider giving it a ⭐ on GitHub. You can also reach me at [joserafaelperezrivero113@gmail.com](mailto:joserafaelperezrivero113@gmail.com) or connect on [LinkedIn](https://www.linkedin.com/in/joserafael016/).

<p align="right">(<a href="#top">Back to top 🔝</a>)</p>
