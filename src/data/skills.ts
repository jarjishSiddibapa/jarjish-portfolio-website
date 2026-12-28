import type { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages', title: 'Languages', icon: 'Code2',
    description: 'What I write applications, queries and automation in.',
    skills: ['Python', 'SQL', 'PL/SQL', 'Java', 'C#'],
  },
  {
    id: 'frameworks', title: 'Frameworks', icon: 'Globe',
    description: 'Used to build the web applications shown above.',
    skills: ['FastAPI', 'Flask', 'React', 'Node.js', 'Express', 'SQLAlchemy', 'Alembic', 'Spring Boot', 'TensorFlow'],
  },
  {
    id: 'data', title: 'Data & Integration', icon: 'Database',
    description: 'The systems and data the applications work with.',
    skills: ['Oracle EBS R12', 'MySQL', 'PostgreSQL', 'ManageEngine API', 'REST APIs', 'pandas', 'OCR'],
  },
  {
    id: 'tools', title: 'Developer Tools', icon: 'Plug',
    description: 'How I build, test and ship, and what I am learning next.',
    skills: ['Git', 'GitHub Actions', 'pytest', 'Postman', 'Claude Code', 'Codex', 'Antigravity', 'Learning: Databricks', 'Learning: PySpark'],
  },
]
