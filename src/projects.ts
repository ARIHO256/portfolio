import marketplace from './assets/marketplace.jpg'

export const skills = [
  ['Frontend', 'JavaScript', 'TypeScript', 'React.js', 'Vite', 'Tailwind CSS'],
  ['Backend', 'Python', 'Django', 'Django REST Framework', 'REST API development', 'Java'],
  ['Databases', 'PostgreSQL', 'MySQL', 'Relational database design'],
  ['Mobile', 'Flutter', 'Android development'],
  ['Tools', 'Git', 'GitHub', 'Linux', 'Ubuntu', 'Docker'],
]

const school = 'https://github.com/ARIHO256/schoolmanagement'

export const projects = [
  {
    name: 'EVZone Marketplace',
    summary: 'Shoppers can browse products, watch live sales and find deals from suppliers. I built responsive shopping pages and connected them to the marketplace’s REST APIs.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'REST APIs'],
    screenshot: marketplace,
    links: [
      ['Live marketplace', 'https://evzonemarketplace.com/'],
      ['Supplier portal', 'https://supplier.evzonemarketplace.com/'],
    ],
    detail: 'My role on the team',
    notes: [
      'I worked on the marketplace from October 2024 to 2026. Alongside the interface work, I helped with database operations, tested features and investigated bugs with other developers.',
      'The wider platform also supports creators, affiliate campaigns and live shopping.',
    ],
  },
  {
    name: 'School Management System',
    summary: 'School staff can add one student at a time or upload a whole class from a CSV file. Each student’s profile brings their details and invoices together.',
    stack: ['Python', 'Django', 'Django REST Framework'],
    links: [['GitHub repository', school]],
    detail: 'Explore the code',
    source: [
      ['Student records', 'Login-required views handle registration, editing and CSV uploads.', 'apps/students/views.py'],
      ['Serializers', 'The API defines separate serializers for student information and results.', 'School-Management-System/api/serializers.py'],
      ['Validation', 'The student creation endpoint returns HTTP 400 with field errors for invalid input.', 'School-Management-System/api/views.py'],
    ].map(([label, description, path]) => ({ label, description, href: school + '/blob/main/' + path })),
  },
] satisfies Project[]

export type Project = {
  name: string
  summary: string
  stack: string[]
  links: [string, string][]
  detail: string
  screenshot?: string
  notes?: string[]
  source?: { label: string, description: string, href: string }[]
}
