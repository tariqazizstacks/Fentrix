const env = import.meta.env as Record<string, string | undefined>

export const site = {
  name: 'Fentrix Technologies',
  shortName: 'Fentrix',
  tagline: 'Technology engineered for what comes next.',
  description:
    'Fentrix Technologies builds AI, software, cybersecurity, data and cloud systems for organisations that need dependable engineering.',
  url: (env.VITE_SITE_URL || 'https://your-domain.com').replace(/\/$/, ''),
  email: env.VITE_CONTACT_EMAIL || 'email: fentrixtechnologies@gmail.com',
  careersEmail: env.VITE_CAREERS_EMAIL || 'careers@your-domain.com',
  /** JSON POST endpoint for the contact form. Empty = form falls back to the visitor's email app. */
  formEndpoint: env.VITE_FORM_ENDPOINT || '',
  /** Optional postal address shown on the contact section. Leave empty to hide. */
  address: '',
  legalUpdated: '3 December 2026',
  socials: {
  linkedin: 'https://www.linkedin.com/company/fentrix/',
  github: 'YOUR_EXISTING_GITHUB_LINK',
  x: 'YOUR_EXISTING_X_LINK',
},
  
}

export interface NavItem {
  label: string
  id: string
  /** Shown in the desktop bar (all items appear in the mobile menu). */
  primary?: boolean
  /** Section ids that should highlight this item. */
  group?: string[]
}

export const navItems: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about', primary: true, group: ['about', 'mission'] },
  { label: 'Services', id: 'services', primary: true, group: ['services', 'technologies'] },
  { label: 'Technologies', id: 'technologies' },
  { label: 'Projects', id: 'projects', primary: true },
  { label: 'Founder', id: 'founder' },
  { label: 'Team', id: 'leadership', primary: true, group: ['founder', 'leadership', 'members'] },
  { label: 'Members', id: 'members' },
  { label: 'Careers', id: 'careers', primary: true },
  { label: 'Contact', id: 'contact', primary: true },
  { label: 'FAQ', id: 'faq', primary: true },
]
