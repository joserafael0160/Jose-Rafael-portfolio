/**
 * Site-wide metadata and social links.
 * Keep the URL in sync with `astro.config.mjs`.
 */

export const SITE = {
  url: 'https://jose-rafael.pages.dev',
  name: 'José Rafael Pérez Rivero',
  shortName: 'José Rafael',
  title: 'José Rafael Pérez Rivero — Full-Stack Developer & Competitive Programmer',
  description:
    'Full-Stack Developer from Havana, Cuba. 2nd-year Computer Science student and Programming TA at MATCOM. Building TypeScript/React/PostgreSQL platforms, Python compilers, C#/Blazor apps, and S-MIPS processor designs. 3× Bronze Medalist in competitive programming.',
  email: 'joserafaelperezrivero113@gmail.com',
  phone: '+53 56843843',
  phoneHref: '+5356843843',
  location: 'Havana, Cuba',
  cv: '/assets/CV/CV-Jose_Rafael-en.pdf',
  ogImage: '/assets/og/og-image.jpg',
  ogImageAlt:
    'José Rafael Pérez Rivero — Full-Stack Developer, Competitive Programmer and Computer Science student at MATCOM'
} as const

export const SOCIALS = {
  github: 'https://github.com/joserafael0160',
  linkedin: 'https://www.linkedin.com/in/joserafael016/',
  telegram: 'https://t.me/jose_rafael016',
  x: 'https://twitter.com/jose_rafael016',
  instagram: 'https://www.instagram.com/jrwebdev/',
  whatsapp: 'https://wa.me/+5356843843'
} as const
