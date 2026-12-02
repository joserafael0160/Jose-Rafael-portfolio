import type { ImageMetadata } from 'astro'
import type { SvgComponent } from 'astro/types'

import AssemblyIcon from '@components/icons/AssemblyIcon.astro'
import BlazorIcon from '@components/icons/BlazorIcon.astro'
import BunIcon from '@components/icons/BunIcon.astro'
import CSharpIcon from '@components/icons/CSharpIcon.astro'
import DrizzleIcon from '@components/icons/DrizzleIcon.astro'
import ExpressIcon from '@components/icons/ExpressIcon.astro'
import HonoIcon from '@components/icons/HonoIcon.astro'
import HTMLIcon from '@components/icons/HTMLIcon.astro'
import HypothesisIcon from '@components/icons/HypothesisIcon.astro'
import JavaScriptIcon from '@components/icons/JavaScriptIcon.astro'
import LogisimIcon from '@components/icons/LogisimIcon.astro'
import NodeJSIcon from '@components/icons/NodeJSIcon.astro'
import PlaywrightIcon from '@components/icons/PlaywrightIcon.astro'
import PostCSSIcon from '@components/icons/PostCSSIcon.astro'
import PostgreSQLIcon from '@components/icons/PostgreSQLIcon.astro'
import PySideIcon from '@components/icons/PySideIcon.astro'
import PytestIcon from '@components/icons/PytestIcon.astro'
import PythonIcon from '@components/icons/PythonIcon.astro'
import ReactIcon from '@components/icons/ReactIcon.astro'
import RuffIcon from '@components/icons/RuffIcon.astro'
import StreamlitIcon from '@components/icons/StreamlitIcon.astro'
import TailwindCSSIcon from '@components/icons/TailwindCSSIcon.astro'
import TypeScriptIcon from '@components/icons/TypeScriptIcon.astro'
import ViteIcon from '@components/icons/ViteIcon.astro'

import AnimeMazeIMG from '@assets/images/projects/anime-maze.webp'
import CalculatorIMG from '@assets/images/projects/calculator.webp'
import ECommerceIMG from '@assets/images/projects/e-commerce.webp'
import IlGustoIMG from '@assets/images/projects/il-gusto.webp'
import InstinctIMG from '@assets/images/projects/instinct.webp'
import JRLinksIMG from '@assets/images/projects/jrlinks.webp'
import MovieFinderIMG from '@assets/images/projects/movie-finder.webp'
import NexusTraceIMG from '@assets/images/projects/nexustrace.webp'
import SMIPSIMG from '@assets/images/projects/s-mips.webp'
import TicTacToeIMG from '@assets/images/projects/tic-tac-toe.webp'

export interface ProjectTag {
  name: string
  icon?: SvgComponent
}

export interface FeaturedProject {
  title: string
  subtitle: string
  period: string
  description: string
  image: ImageMetadata
  altImage: string
  tags: ProjectTag[]
  github: string | null
  link: string | null
  private: boolean
}

export interface OtherProject {
  title: string
  description: string
  image?: ImageMetadata
  tags: ProjectTag[]
  github: string | null
  link: string | null
}

export const TAGS: Record<string, ProjectTag> = {
  ASSEMBLY: { name: 'MIPS Assembly', icon: AssemblyIcon },
  BLAZOR: { name: 'Blazor', icon: BlazorIcon },
  BUN: { name: 'Bun', icon: BunIcon },
  CSHARP: { name: 'C#', icon: CSharpIcon },
  DRIZZLE: { name: 'Drizzle ORM', icon: DrizzleIcon },
  EXPRESS: { name: 'Express', icon: ExpressIcon },
  HONO: { name: 'Hono', icon: HonoIcon },
  HTML: { name: 'HTML5', icon: HTMLIcon },
  HYPOTHESIS: { name: 'Hypothesis', icon: HypothesisIcon },
  JAVASCRIPT: { name: 'JavaScript', icon: JavaScriptIcon },
  LOGISIM: { name: 'Logisim Evolution', icon: LogisimIcon },
  NODE: { name: 'Node.js', icon: NodeJSIcon },
  PLAYWRIGHT: { name: 'Playwright', icon: PlaywrightIcon },
  POSTCSS: { name: 'PostCSS', icon: PostCSSIcon },
  POSTGRESQL: { name: 'PostgreSQL', icon: PostgreSQLIcon },
  PYSIDE: { name: 'PySide6', icon: PySideIcon },
  PYTEST: { name: 'Pytest', icon: PytestIcon },
  PYTHON: { name: 'Python', icon: PythonIcon },
  REACT: { name: 'React', icon: ReactIcon },
  RUFF: { name: 'Ruff', icon: RuffIcon },
  STREAMLIT: { name: 'Streamlit', icon: StreamlitIcon },
  TAILWIND: { name: 'Tailwind CSS', icon: TailwindCSSIcon },
  TYPESCRIPT: { name: 'TypeScript', icon: TypeScriptIcon },
  VITE: { name: 'Vite', icon: ViteIcon }
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: 'NexusTrace',
    subtitle: 'Multi-organization B2B traceability platform',
    period: 'AvanCode Challenge 2026 · Team OfflineWizards',
    description:
      'Offline-first PWA built in a two-person team for the Avangenio hackathon. PostgreSQL 17 with Row-Level Security (RLS), an immutable trigger-based ledger, DAG traceability with recursive CTEs, bilateral handshakes, AES-256-GCM credential encryption, and a read-only AI assistant with guardrails.',
    image: NexusTraceIMG,
    altImage: 'NexusTrace traceability dashboard',
    tags: [TAGS.BUN, TAGS.TYPESCRIPT, TAGS.REACT, TAGS.HONO, TAGS.DRIZZLE, TAGS.POSTGRESQL, TAGS.PLAYWRIGHT],
    github: null,
    link: null,
    private: true
  },
  {
    title: 'Instinct of the Lamb',
    subtitle: 'Compiler, interpreter and ecosystem simulator',
    period: 'In progress · Private repository',
    description:
      'Compiler, AST-based interpreter and tick-based 2D ecosystem simulator for a custom language (.ins). Strict separation between the pure Python core, extensible theme catalogs (Cults), a CLI runner and a PySide6 GUI, backed by a mirror test suite with property-based testing.',
    image: InstinctIMG,
    altImage: 'Instinct of the Lamb simulator and code editor',
    tags: [TAGS.PYTHON, TAGS.PYSIDE, TAGS.PYTEST, TAGS.HYPOTHESIS, TAGS.RUFF],
    github: null,
    link: null,
    private: true
  },
  {
    title: 'S-MIPS Multicycle CPU',
    subtitle: 'Processor microarchitecture in Logisim Evolution',
    period: 'In progress · Computer Architecture coursework',
    description:
      'Multicycle processor executing the 23-instruction S-MIPS ISA plus MARS extensions, syscall, and byte-level memory access (lb/lbu/sb). Built around a single ALU, a state machine in Control_Unit and a Register_File, verified with a custom MIPS assembly test suite against MARS.',
    image: SMIPSIMG,
    altImage: 'S-MIPS multicycle processor circuit in Logisim Evolution',
    tags: [TAGS.LOGISIM, TAGS.ASSEMBLY, TAGS.PYTHON],
    github: 'https://github.com/joserafael0160/Arquitectura-Computadoras',
    link: null,
    private: false
  },
  {
    title: 'Il Gusto Giusto',
    subtitle: 'Restaurant management system',
    period: '2025 – 2026 · Private repository',
    description:
      'Restaurant management application centered on an intelligent order scheduler that detects table and chef collisions by interval, finds the next available slot and applies extensible culinary rules with the Strategy pattern. Includes menu, staff, inventory and accounting modules on a SOLID architecture.',
    image: IlGustoIMG,
    altImage: 'Il Gusto Giusto restaurant management dashboard',
    tags: [TAGS.PYTHON, TAGS.STREAMLIT, TAGS.PYTEST],
    github: null,
    link: null,
    private: true
  },
  {
    title: 'Anime Maze (Maze Runners)',
    subtitle: 'Turn-based multiplayer labyrinth game',
    period: '2024 – 2025',
    description:
      'Turn-based web game for 1–4 players where anime heroes with unique stats and abilities traverse procedurally generated mazes up to 35×35. Movement, interactive traps and strategic combat in C#/.NET 8, with all pixel-art sprites and tiles drawn from scratch in LibreSprite.',
    image: AnimeMazeIMG,
    altImage: 'Anime Maze pixel-art labyrinth game',
    tags: [TAGS.CSHARP, TAGS.BLAZOR, TAGS.TAILWIND, TAGS.JAVASCRIPT],
    github: 'https://github.com/joserafael0160/Maze-Runners',
    link: null,
    private: false
  }
]

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: 'Movie Finder',
    description:
      'Film search engine using the OMDb API with debounced queries, duplicate-search prevention and custom React hooks.',
    image: MovieFinderIMG,
    tags: [TAGS.REACT, TAGS.VITE, TAGS.POSTCSS],
    github: 'https://github.com/joserafael0160/Movie-Finder',
    link: 'https://joserafael0160.github.io/Movie-Finder/'
  },
  {
    title: 'E-commerce',
    description:
      'Storefront with category and price filters plus a persistent cart built with useContext and localStorage.',
    image: ECommerceIMG,
    tags: [TAGS.REACT, TAGS.VITE, TAGS.POSTCSS],
    github: 'https://github.com/joserafael0160/E-commerce',
    link: 'https://joserafael0160.github.io/E-commerce/'
  },
  {
    title: 'movieAPI',
    description: 'RESTful API built with Node.js and Express following clean routing and backend practices.',
    tags: [TAGS.NODE, TAGS.EXPRESS, TAGS.JAVASCRIPT],
    github: 'https://github.com/joserafael0160/movieAPI',
    link: null
  },
  {
    title: 'JRLinks',
    description: 'Link-in-bio page that keeps every profile and contact channel in one place.',
    image: JRLinksIMG,
    tags: [TAGS.HTML, TAGS.POSTCSS, TAGS.JAVASCRIPT, TAGS.VITE],
    github: 'https://github.com/joserafael0160/JRLinks',
    link: 'https://jrlinks.pages.dev/'
  },
  {
    title: 'Calculator',
    description: 'Accessible online calculator for quick everyday arithmetic.',
    image: CalculatorIMG,
    tags: [TAGS.HTML, TAGS.POSTCSS, TAGS.JAVASCRIPT, TAGS.VITE],
    github: 'https://github.com/joserafael0160/Calculator',
    link: 'https://joserafael0160.github.io/Calculator/'
  },
  {
    title: 'Tic Tac Toe',
    description: 'Classic game built with React, including win/tie detection and a confetti finish.',
    image: TicTacToeIMG,
    tags: [TAGS.REACT, TAGS.VITE, TAGS.POSTCSS],
    github: 'https://github.com/joserafael0160/tic-tac-toe',
    link: 'https://joserafael0160.github.io/tic-tac-toe/'
  }
]
