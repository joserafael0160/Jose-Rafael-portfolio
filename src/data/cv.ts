/**
 * CV-backed content: professional experience, education and competitive
 * programming profiles. Keep it in sync with the PDF in `public/assets/CV`
 * and the profile README.
 */

export const COMPETITIVE_PROFILES = [
  { name: 'Codeforces', url: 'https://github.com/joserafael0160/Codeforces' },
  { name: 'CSES', url: 'https://github.com/joserafael0160/CSES-Solutions' },
  { name: 'CodeChef', url: 'https://github.com/joserafael0160/CodeChef' },
  { name: 'LeetCode', url: 'https://github.com/joserafael0160/LeetCode' },
  { name: 'DMOJ-UCLV', url: 'https://github.com/joserafael0160/DMOJ-UCLV' }
] as const

export const EXPERIENCE = [
  {
    company: 'AvanCode Challenge 2026 (Avangenio Hackathon)',
    role: 'Full-Stack Co-developer — NexusTrace',
    team: 'Team OfflineWizards (2 people)',
    period: '2026',
    location: 'Havana, Cuba',
    bullets: [
      'Co-built an end-to-end multi-company B2B traceability platform and offline-first PWA in a Bun monorepo (TypeScript, React 19, Tailwind CSS 4, Hono, Drizzle ORM, Zod v4).',
      'PostgreSQL 17 with Row-Level Security (RLS), an immutable trigger-based ledger, DAG traceability with recursive CTEs, bilateral handshakes, AES-256-GCM credential encryption, and a read-only AI assistant with guardrails.',
      'Offline-first support for carriers via Service Worker and idempotent sync, validated with Testcontainers, Vitest, MSW, and Playwright E2E tests.'
    ]
  },
  {
    company: 'Faculty of Mathematics and Computing (MATCOM), University of Havana',
    role: 'Programming Teaching Assistant (TA)',
    team: '',
    period: 'Present',
    location: 'Havana, Cuba',
    bullets: [
      'Teaching support and technical mentoring for first-year students in programming fundamentals, algorithmic thinking, and software development best practices.'
    ]
  },
  {
    company: 'Cuban Society of Mathematics and Computing (SCMC)',
    role: 'Technical Lead & Web Developer',
    team: 'University initiative',
    period: '2025',
    location: 'MATCOM, Havana',
    bullets: [
      'Led and mentored a student team building the SCMC and Friends of Mathematical Culture web portals, managing their test deployments on Cloudflare.'
    ]
  }
] as const

export const EDUCATION = {
  school: 'University of Havana — Faculty of Mathematics and Computing (MATCOM)',
  degree: 'B.S. in Computer Science',
  status: '2nd year in progress',
  location: 'Havana, Cuba',
  highlights: [
    '3 Bronze medals in competitive programming (Municipal, Provincial and Central Region contests in C++), earning direct admission to Computer Science.',
    'Documented solutions to algorithmic problems in public repositories for Codeforces, CSES, CodeChef, LeetCode and DMOJ-UCLV.'
  ]
} as const
