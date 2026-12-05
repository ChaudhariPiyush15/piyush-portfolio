export interface ContactLink {
  readonly label: string
  readonly href: string
}

export const CONTACT = {
  email: 'piyushchaudhari5535@gmail.com',
  emailLines: ['piyushchaudhari5535', '@gmail.com'] as const,
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/ChaudhariPiyush15',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/piyush-chaudhari15',
    },
  ] as readonly ContactLink[],
  colophon:
    'Set in Anybody, Newsreader and IBM Plex Mono. Built with React, GSAP and Lenis. © 2026 Piyush Chaudhari.',
} as const
