import type { SvgComponent } from 'astro/types'

import AssemblyIcon from '@components/icons/AssemblyIcon.astro'
import AstroIcon from '@components/icons/AstroIcon.astro'
import BlazorIcon from '@components/icons/BlazorIcon.astro'
import BunIcon from '@components/icons/BunIcon.astro'
import CIcon from '@components/icons/CIcon.astro'
import CPPIcon from '@components/icons/CPPIcon.astro'
import CSharpIcon from '@components/icons/CSharpIcon.astro'
import CSSIcon from '@components/icons/CSSIcon.astro'
import CloudflareIcon from '@components/icons/CloudflareIcon.astro'
import DockerIcon from '@components/icons/DockerIcon.astro'
import DotNetIcon from '@components/icons/DotNetIcon.astro'
import DrizzleIcon from '@components/icons/DrizzleIcon.astro'
import ESLintIcon from '@components/icons/ESLintIcon.astro'
import EnglishIcon from '@components/icons/EnglishIcon.astro'
import ExpressIcon from '@components/icons/ExpressIcon.astro'
import GitIcon from '@components/icons/GitIcon.astro'
import GitHubIcon from '@components/icons/GitHubIcon.astro'
import HonoIcon from '@components/icons/HonoIcon.astro'
import HTMLIcon from '@components/icons/HTMLIcon.astro'
import HypothesisIcon from '@components/icons/HypothesisIcon.astro'
import JavaScriptIcon from '@components/icons/JavaScriptIcon.astro'
import LaTeXIcon from '@components/icons/LaTeXIcon.astro'
import LinuxIcon from '@components/icons/LinuxIcon.astro'
import LogisimIcon from '@components/icons/LogisimIcon.astro'
import ManimIcon from '@components/icons/ManimIcon.astro'
import MongoDBIcon from '@components/icons/MongoDBIcon.astro'
import MSWIcon from '@components/icons/MSWIcon.astro'
import MySQLIcon from '@components/icons/MySQLIcon.astro'
import NodeJSIcon from '@components/icons/NodeJSIcon.astro'
import NPMIcon from '@components/icons/NPMIcon.astro'
import PlaywrightIcon from '@components/icons/PlaywrightIcon.astro'
import PostCSSIcon from '@components/icons/PostCSSIcon.astro'
import PostgreSQLIcon from '@components/icons/PostgreSQLIcon.astro'
import PrettierIcon from '@components/icons/PrettierIcon.astro'
import PySideIcon from '@components/icons/PySideIcon.astro'
import PytestIcon from '@components/icons/PytestIcon.astro'
import PythonIcon from '@components/icons/PythonIcon.astro'
import ReactIcon from '@components/icons/ReactIcon.astro'
import RuffIcon from '@components/icons/RuffIcon.astro'
import SassIcon from '@components/icons/SassIcon.astro'
import SpanishIcon from '@components/icons/SpanishIcon.astro'
import SQLIcon from '@components/icons/SQLIcon.astro'
import StreamlitIcon from '@components/icons/StreamlitIcon.astro'
import TailwindCSSIcon from '@components/icons/TailwindCSSIcon.astro'
import TestcontainersIcon from '@components/icons/TestcontainersIcon.astro'
import TypeScriptIcon from '@components/icons/TypeScriptIcon.astro'
import ViteIcon from '@components/icons/ViteIcon.astro'
import VitestIcon from '@components/icons/VitestIcon.astro'
import ZodIcon from '@components/icons/ZodIcon.astro'

export interface Skill {
  name: string
  logo: SvgComponent
}

export interface SkillGroup {
  group: string
  skills: Skill[]
}

const languages: Skill[] = [
  { name: 'TypeScript', logo: TypeScriptIcon },
  { name: 'JavaScript', logo: JavaScriptIcon },
  { name: 'Python', logo: PythonIcon },
  { name: 'C#', logo: CSharpIcon },
  { name: 'C++', logo: CPPIcon },
  { name: 'C', logo: CIcon },
  { name: 'SQL', logo: SQLIcon },
  { name: 'HTML5', logo: HTMLIcon },
  { name: 'CSS3', logo: CSSIcon },
  { name: 'MIPS Assembly', logo: AssemblyIcon },
  { name: 'LaTeX', logo: LaTeXIcon }
]

const frontEnd: Skill[] = [
  { name: 'React', logo: ReactIcon },
  { name: 'Astro', logo: AstroIcon },
  { name: 'Tailwind CSS', logo: TailwindCSSIcon },
  { name: 'Blazor', logo: BlazorIcon },
  { name: 'Sass', logo: SassIcon },
  { name: 'PostCSS', logo: PostCSSIcon },
  { name: 'PySide6', logo: PySideIcon },
  { name: 'Streamlit', logo: StreamlitIcon }
]

const backEnd: Skill[] = [
  { name: 'Node.js', logo: NodeJSIcon },
  { name: 'Bun', logo: BunIcon },
  { name: 'Express', logo: ExpressIcon },
  { name: 'Hono', logo: HonoIcon },
  { name: '.NET', logo: DotNetIcon },
  { name: 'Drizzle ORM', logo: DrizzleIcon },
  { name: 'Zod', logo: ZodIcon }
]

const databases: Skill[] = [
  { name: 'PostgreSQL', logo: PostgreSQLIcon },
  { name: 'MySQL', logo: MySQLIcon },
  { name: 'MongoDB', logo: MongoDBIcon }
]

const testing: Skill[] = [
  { name: 'Pytest', logo: PytestIcon },
  { name: 'Vitest', logo: VitestIcon },
  { name: 'Playwright', logo: PlaywrightIcon },
  { name: 'Hypothesis', logo: HypothesisIcon },
  { name: 'Testcontainers', logo: TestcontainersIcon },
  { name: 'MSW', logo: MSWIcon }
]

const codeQuality: Skill[] = [
  { name: 'ESLint', logo: ESLintIcon },
  { name: 'Prettier', logo: PrettierIcon },
  { name: 'Ruff', logo: RuffIcon }
]

const tools: Skill[] = [
  { name: 'Git', logo: GitIcon },
  { name: 'GitHub', logo: GitHubIcon },
  { name: 'Linux', logo: LinuxIcon },
  { name: 'Cloudflare', logo: CloudflareIcon },
  { name: 'Docker', logo: DockerIcon },
  { name: 'Vite', logo: ViteIcon },
  { name: 'npm', logo: NPMIcon },
  { name: 'Manim', logo: ManimIcon },
  { name: 'Logisim', logo: LogisimIcon }
]

const spokenLanguages: Skill[] = [
  { name: 'Spanish (Native)', logo: SpanishIcon },
  { name: 'English (B1)', logo: EnglishIcon }
]

export const SKILL_GROUPS: SkillGroup[] = [
  { group: 'Languages', skills: languages },
  { group: 'Front-End & UI', skills: frontEnd },
  { group: 'Back-End & Runtimes', skills: backEnd },
  { group: 'Databases', skills: databases },
  { group: 'Testing', skills: testing },
  { group: 'Code Quality', skills: codeQuality },
  { group: 'Tools & DevOps', skills: tools },
  { group: 'Spoken Languages', skills: spokenLanguages }
]
