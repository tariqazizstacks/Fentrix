export type ProjectCategory = 'AI & ML' | 'Web' | 'Security' | 'Cloud' | 'Data' | 'Design'

export interface Project {
  id: string
  title: string
  category: ProjectCategory
  description: string
  tags: string[]
  image: string
  /** Optional link to a case study or live site. Hidden when empty. */
  url?: string
  /** Remove (or set false) once you replace the entry with a real project. */
  sample?: boolean
}

export const projectCategories: ProjectCategory[] = ['AI & ML', 'Web', 'Security', 'Cloud', 'Data', 'Design']

export const projects: Project[] = [
  { id: 'p1', title: 'Document Intelligence Engine', category: 'AI & ML', sample: true,
    description: 'Sample project: extracts and classifies information from large document sets.', tags: ['Python', 'LLM tooling', 'FastAPI'], image: '/images/projects/p1.svg' },
  { id: 'p2', title: 'Operations Analytics Dashboard', category: 'Data', sample: true,
    description: 'Sample project: a real-time reporting layer for operational metrics.', tags: ['React', 'PostgreSQL', 'Pandas'], image: '/images/projects/p2.svg' },
  { id: 'p3', title: 'Secure Access Platform', category: 'Security', sample: true,
    description: 'Sample project: role-based access control with full audit trails.', tags: ['Node.js', 'OWASP', 'Redis'], image: '/images/projects/p3.svg' },
  { id: 'p4', title: 'Cloud Migration Toolkit', category: 'Cloud', sample: true,
    description: 'Sample project: automated infrastructure and zero-downtime releases.', tags: ['AWS', 'Terraform', 'Kubernetes'], image: '/images/projects/p4.svg' },
  { id: 'p5', title: 'Customer Portal Redesign', category: 'Web', sample: true,
    description: 'Sample project: a faster, accessible portal for a services business.', tags: ['React', 'TypeScript', 'Tailwind CSS'], image: '/images/projects/p5.svg' },
  { id: 'p6', title: 'Brand & Product Design System', category: 'Design', sample: true,
    description: 'Sample project: shared components and guidelines across products.', tags: ['Figma', 'Design systems', 'Accessibility'], image: '/images/projects/p6.svg' },
]
