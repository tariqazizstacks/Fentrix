import { Brain, Code2, Globe, Server, ShieldCheck, BarChart3, Cloud, PenTool, type LucideIcon } from 'lucide-react'

export interface Service {
  id: string
  title: string
  summary: string
  details: string[]
  image: string
  icon: LucideIcon
}

export const services: Service[] = [
  { id: 'ai', title: 'AI & Machine Learning', icon: Brain, image: '/images/services/ai.svg',
    summary: 'Models and intelligent features that solve a defined business problem.',
    details: ['Predictive models and classification', 'Language and vision features', 'Model evaluation and monitoring', 'Responsible-AI review'] },
  { id: 'software', title: 'Software Engineering', icon: Code2, image: '/images/services/software.svg',
    summary: 'Maintainable software built with tests, reviews and clear documentation.',
    details: ['Custom business applications', 'System design and refactoring', 'Automated testing', 'Long-term maintenance'] },
  { id: 'web', title: 'Web & Frontend', icon: Globe, image: '/images/services/web.svg',
    summary: 'Fast, accessible interfaces that work on every screen.',
    details: ['Responsive web applications', 'Design-system implementation', 'Performance and accessibility audits', 'Progressive web apps'] },
  { id: 'backend', title: 'Backend & APIs', icon: Server, image: '/images/services/backend.svg',
    summary: 'Reliable services, databases and integrations behind your product.',
    details: ['REST and event-driven APIs', 'Database design', 'Third-party integrations', 'Scalable architecture'] },
  { id: 'security', title: 'Cybersecurity', icon: ShieldCheck, image: '/images/services/security.svg',
    summary: 'Practical security reviews and hardening for applications and infrastructure.',
    details: ['Application security reviews', 'Access-control design', 'Secure development practices', 'Incident-readiness planning'] },
  { id: 'data', title: 'Data Science & Analytics', icon: BarChart3, image: '/images/services/data.svg',
    summary: 'Turn raw data into dashboards and decisions people can trust.',
    details: ['Data pipelines', 'Dashboards and reporting', 'Statistical analysis', 'Data-quality checks'] },
  { id: 'cloud', title: 'Cloud & DevOps', icon: Cloud, image: '/images/services/cloud.svg',
    summary: 'Automated delivery and infrastructure that stays dependable as you grow.',
    details: ['CI/CD pipelines', 'Infrastructure as code', 'Observability and alerting', 'Cost-aware cloud design'] },
  { id: 'design', title: 'UI/UX & Brand Design', icon: PenTool, image: '/images/services/design.svg',
    summary: 'Product and brand design that is clear, consistent and usable.',
    details: ['User research and flows', 'Interface and prototype design', 'Brand identity systems', 'Graphic and motion assets'] },
]
