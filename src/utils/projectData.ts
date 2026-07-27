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
    title: 'ResiPlanAI - 2nd Place Soroka Hospital Hackathon',
    description:
      'AI-powered residency planning platform that revolutionizes medical training schedules. Awarded 2nd place at the Soroka Hospital hackathon for innovative healthcare technology.',
    category: 'AI/ML',
    icon: 'Award',
    technologies: ['Python', 'AI/ML', 'Healthcare Tech', 'Optimization Algorithms', 'Data Analysis'],
    highlights: [
      '2nd Place - Soroka Hospital Hackathon',
      'AI-driven schedule optimization',
      'Healthcare workflow automation',
      'Real-world medical application'
    ],
    github: 'https://github.com/Amit-Malka/ResiPlanAI',
  },
  {
    id: 'financial-rag',
    title: 'Financial RAG System',
    description:
      'Advanced hybrid RAG agent for SEC 10Q financial document analysis combining vector and graph retrieval architectures.',
    category: 'AI/ML',
    icon: 'Brain',
    technologies: ['Python', 'LlamaIndex', 'ChromaDB', 'Neo4j', 'Gradio', 'RAG Systems'],
    highlights: [
      'Multi-modal pipeline processing',
      'Hybrid vector + graph retrieval',
      'Interactive Gradio interface',
      'Real-time optimization controls'
    ],
    github: 'https://github.com/Amit-Malka/Financial-Hybrid-RAG-System',
  },
  {
    id: 'genomic-pipeline',
    title: 'Genomic Data Analysis Pipeline',
    description:
      'Comprehensive single-cell RNA sequencing analysis system with custom algorithms for high-dimensional biological data.',
    category: 'Data Science',
    icon: 'BarChart3',
    technologies: ['R', 'Bioinformatics', 'Statistical Analysis', 'Data Visualization', 'ggplot2', 'Seurat'],
    highlights: [
      'End-to-end data pipeline',
      'Custom normalization algorithms',
      'Advanced clustering techniques',
      'Comprehensive documentation'
    ],
    github: 'https://github.com/Amit-Malka/BSc-research-project',
  },
  {
    id: 'cortex',
    title: 'Cortex - Intelligent Drive Management & Analytics',
    description:
      'A full-stack application for cloud storage: bi-directional Google Drive sync, an AI conversational interface for metadata queries, and an analytics dashboard with interactive visualizations.',
    category: 'Full Stack',
    icon: 'Database',
    technologies: ['Vue 3', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'OpenAI API', 'Google Drive API', 'Tailwind CSS'],
    highlights: [
      'Bi-directional G-Drive sync',
      'AI-powered metadata queries',
      'Interactive analytics dashboard',
      'OpenAI API integration'
    ],
    github: 'https://github.com/Amit-Malka/Cortex',
  },
];
