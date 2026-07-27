export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'AI/ML' | 'Data Science' | 'Full Stack';
  icon: string;
  technologies: string[];
  highlights: string[];
  github: string;
  liveDemo?: string;
}

export const projectsData: Project[] = [
  {
    id: 'resiplanai',
    title: 'ResiPlanAI - 🏆 2nd Place Soroka Hospital Hackathon',
    description:
      'AI-powered residency planning platform. 2nd place at the Soroka Hospital hackathon.',
    category: 'AI/ML',
    icon: 'Award',
    technologies: ['Python', 'AI/ML', 'Healthcare Tech', 'Optimization Algorithms', 'Data Analysis'],
    highlights: [
      '2nd Place – Soroka Hospital Hackathon',
      'AI-driven schedule optimization',
      'Healthcare workflow automation',
    ],
    github: 'https://github.com/Amit-Malka/ResiPlanAI',
  },
  {
    id: 'financial-rag',
    title: 'Financial RAG System',
    description:
      'Hybrid RAG agent for SEC 10Q financial document analysis using vector and graph retrieval.',
    category: 'AI/ML',
    icon: 'Brain',
    technologies: ['Python', 'LlamaIndex', 'ChromaDB', 'Neo4j', 'Gradio', 'RAG Systems'],
    highlights: [
      'Multi-modal document pipeline',
      'Hybrid vector + graph retrieval',
      'Interactive Gradio interface',
      'Real-time query controls',
    ],
    github: 'https://github.com/Amit-Malka/Financial-Hybrid-RAG-System',
  },
  {
    id: 'genomic-pipeline',
    title: 'Genomic Data Analysis Pipeline',
    description:
      'Single-cell RNA sequencing analysis pipeline with custom normalization and clustering.',
    category: 'Data Science',
    icon: 'BarChart3',
    technologies: ['R', 'Bioinformatics', 'Statistical Analysis', 'Data Visualization', 'ggplot2', 'Seurat'],
    highlights: [
      'End-to-end data pipeline',
      'Custom normalization algorithms',
      'Advanced clustering techniques',
      'Reproducible research workflow',
    ],
    github: 'https://github.com/Amit-Malka/BSc-research-project',
  },
  {
    id: 'cortex',
    title: 'Cortex - Intelligent Drive Management & Analytics',
    description:
      'Full-stack drive management app with Google Drive sync, AI metadata queries, and analytics dashboards.',
    category: 'Full Stack',
    icon: 'Database',
    technologies: ['Vue 3', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'OpenAI API', 'Google Drive API', 'Tailwind CSS'],
    highlights: [
      'Bi-directional G-Drive sync',
      'AI-powered metadata queries',
      'Interactive analytics dashboard',
      'PostgreSQL + Prisma backend',
    ],
    github: 'https://github.com/Amit-Malka/Cortex',
  },
];
