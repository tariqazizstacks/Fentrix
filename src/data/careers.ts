export interface Position {
  id: string
  title: string
  department: string
  type: string
  location: string
  summary: string
  requirements: string[]
  open: boolean
  /** Optional external application URL. If empty, "Apply" opens an email to the careers address. */
  applyUrl?: string
}

export const perks = [
  { title: 'Build real products', text: 'Work on systems that ship and are used, with clear ownership.' },
  { title: 'Keep learning', text: 'Make time for research, mentoring and new tools.' },
  { title: 'Work with focus', text: 'Small teams, clear priorities and respect for deep work.' },
]

// Sample listings: edit freely or set open:false for closed roles.
export const positions: Position[] = [
  { id: 'c1', title: 'Frontend Engineer', department: 'Frontend Development', type: 'Full-time', location: 'Remote / On-site', open: true,
    summary: 'Build accessible, high-performance interfaces with React and TypeScript.',
    requirements: ['Strong React and TypeScript skills', 'Attention to accessibility and performance', 'Portfolio or GitHub work'] },
  { id: 'c2', title: 'Backend Engineer', department: 'Backend Development', type: 'Full-time', location: 'Remote / On-site', open: true,
    summary: 'Design APIs and services that are secure, tested and easy to operate.',
    requirements: ['Node.js or Python experience', 'Database design', 'Testing and code review habits'] },
  { id: 'c3', title: 'Machine Learning Engineer', department: 'AI & Machine Learning', type: 'Full-time', location: 'Remote / On-site', open: true,
    summary: 'Take models from experiment to production with solid evaluation.',
    requirements: ['Python and PyTorch or TensorFlow', 'Model evaluation', 'MLOps awareness'] },
  { id: 'c4', title: 'Security Analyst', department: 'Cybersecurity', type: 'Full-time', location: 'Remote / On-site', open: true,
    summary: 'Review applications and infrastructure and help teams fix what matters.',
    requirements: ['Web and cloud security fundamentals', 'Threat modelling', 'Clear written reporting'] },
  { id: 'c5', title: 'UI/UX Designer', department: 'UI/UX Design', type: 'Contract', location: 'Remote', open: true,
    summary: 'Shape clear product experiences from research through to prototypes.',
    requirements: ['Figma proficiency', 'Design-system thinking', 'Portfolio of product work'] },
  { id: 'c6', title: 'DevOps Engineer', department: 'Cloud & DevOps', type: 'Full-time', location: 'Remote / On-site', open: false,
    summary: 'Automate delivery and keep infrastructure dependable.',
    requirements: ['CI/CD and infrastructure as code', 'Docker and Kubernetes', 'Monitoring and alerting'] },
]
