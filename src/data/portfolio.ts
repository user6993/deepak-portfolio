export const profile = {
  name: 'Deepak Yadav',
  title: 'AI/ML Engineer | Python Developer | Generative AI Enthusiast',
  intro:
    'Passionate about building intelligent applications, exploring emerging AI technologies, and transforming ideas into practical solutions.',
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? '',
  github: 'https://github.com/user6993',
}

export const roles = [
  'AI/ML Engineer',
  'Python Developer',
  'Machine Learning Enthusiast',
  'Generative AI Explorer',
  'Software Developer',
]

export const skillGroups = [
  {
    title: 'Programming languages',
    icon: 'code',
    skills: ['Python', 'Java', 'C', 'C++'],
  },
  {
    title: 'AI & machine learning',
    icon: 'brain',
    skills: ['Machine Learning', 'Natural Language Processing', 'Generative AI', 'Large Language Models', 'RAG Fundamentals'],
  },
  {
    title: 'Deep learning',
    icon: 'network',
    skills: ['Deep Learning', 'TensorFlow', 'PyTorch'],
  },
  {
    title: 'Python libraries',
    icon: 'layers',
    skills: ['NumPy', 'Pandas', 'Scikit-learn', 'NLTK', 'Streamlit'],
  },
  {
    title: 'Development tools',
    icon: 'terminal',
    skills: ['Git', 'GitHub', 'VS Code', 'Google Colab', 'PyCharm'],
  },
  {
    title: 'Currently exploring',
    icon: 'sparkles',
    skills: ['Generative AI', 'RAG', 'Agentic AI', 'LangChain', 'FastAPI', 'Django'],
  },
]

export type Project = {
  id: string
  number: string
  title: string
  category: string
  description: string
  technologies: string[]
  features: string[]
  visual: 'health' | 'coach' | 'sentiment'
  githubUrl: string
  liveUrl: string
}

export const projects: Project[] = [
  {
    id: 'healthcare-diagnosis',
    number: '01',
    title: 'AI Healthcare Diagnosis Assistant',
    category: 'Machine learning · Healthcare',
    description:
      'An AI-powered healthcare assistance application that uses machine learning to analyze user-provided health parameters and generate predictive insights.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'Random Forest'],
    features: ['User input interface', 'Machine learning-based predictions', 'Interactive dashboard', 'Structured result presentation'],
    visual: 'health',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'placement-coach',
    number: '02',
    title: 'AI Placement Coach',
    category: 'AI/ML · Career preparation',
    description:
      'An AI-powered placement preparation application designed to help students analyze resumes and compare them with job descriptions.',
    technologies: ['Python', 'AI/ML', 'React', 'Backend Technologies', 'Database'],
    features: ['Resume analysis', 'Job description matching', 'Skill gap identification', 'Placement preparation assistance'],
    visual: 'coach',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'sentiment-analysis',
    number: '03',
    title: 'NLP Sentiment Analysis',
    category: 'Natural language processing',
    description:
      'A Natural Language Processing project that analyzes textual data and identifies sentiment.',
    technologies: ['Python', 'NLP', 'NLTK', 'Pandas', 'Scikit-learn'],
    features: ['Text preprocessing', 'Sentiment classification', 'Data analysis', 'Machine learning pipeline'],
    visual: 'sentiment',
    githubUrl: '',
    liveUrl: '',
  },
]

export const education = {
  degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
  institution: 'United Institute of Technology',
  university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
  years: '2024 – 2028',
  cgpa: '8.52',
}
