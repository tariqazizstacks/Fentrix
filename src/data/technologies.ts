export interface TechGroup { id: string; label: string; items: string[] }

export const technologyGroups: TechGroup[] = [
  { id: 'frontend', label: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'Vite'] },
  { id: 'backend', label: 'Backend', items: ['Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'GraphQL', 'REST'] },
  { id: 'ai', label: 'AI & Data', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Pandas', 'Jupyter', 'LLM tooling', 'Vector databases'] },
  { id: 'cloud', label: 'Cloud & Security', items: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'OWASP practices', 'Zero-trust design'] },
  { id: 'design', label: 'Design', items: ['Figma', 'Design systems', 'Prototyping', 'Motion design', 'Accessibility (WCAG)'] },
]
