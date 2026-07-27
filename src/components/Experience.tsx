import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ExternalLink, Github } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import CertificatePreview from './CertificatePreview';

const MILUIMAI_CERT_PDF = `${process.env.PUBLIC_URL}/certificates/miluimai-techtroop.pdf`;
const MILUIMAI_CERT_PREVIEW = `${process.env.PUBLIC_URL}/certificates/miluimai-techtroop-preview.webp`;

const Experience: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const experiences: Array<{
    type: 'education' | 'work' | 'project';
    title: string;
    company: string;
    period: string;
    location: string;
    description: string;
    highlights: string[];
    links?: Array<{ label: string; url: string }>;
  }> = [
    {
      type: 'work',
      title: 'AI Builder',
      company: 'DIT Technologies',
      period: '8/2026 – Present',
      location: 'Israel',
      description:
        'Building AI solutions at DIT Technologies, an engineering firm focused on smart infrastructure and critical systems.',
      highlights: [
        'Applied AI',
        'LLM Integration',
        'Intelligent Systems',
      ],
      links: [
        { label: 'Company Site', url: 'https://dit.co.il/' }
      ]
    },
    {
      type: 'education',
      title: 'MiluimAI - AI for Developers',
      company: 'TechTroop',
      period: '5/2026 – 7/2026',
      location: 'Israel',
      description:
        'Practical AI-for-developers training: AI-native workflows, RAG systems on real data, and LLM-based agents. Capstone: an LLM-based final project.',
      highlights: [
        'AI-Native Development',
        'RAG Pipelines & Vector DBs',
        'AI Agents & Automations',
        'MCP',
      ],
      links: [
        { label: 'Course Page', url: 'https://tech-troop.co.il/gen-ai/' }
      ]
    },
    {
      type: 'education',
      title: 'Wix Jumpstart - Reservists Tech Training Program',
      company: 'Wix & Milumentor',
      period: '2/2026 – 5/2026',
      location: 'Wix Campus, Tel Aviv',
      description:
        'Selective Wix & Milumentor program for reservists: mentor-led sprints at the Wix Campus. Built and shipped real projects bridging academic theory and industry practice.',
      highlights: [
        'React Component Architecture',
        'Async JS & API Integration',
        'CI/CD & Deployment',
        'LLM Integration',
      ],
      links: [
        { label: 'Weather App Project', url: 'https://github.com/Amit-Malka/Weather-App' },
        { label: 'Program Site', url: 'https://www.wixjumpstart.com/' }
      ]
    },
    {
      type: 'education',
      title: 'AI Development Course',
      company: 'Ben-Gurion University & The Institute',
      period: '6/2025 – 9/2025',
      location: 'Israel',
      description:
        'LLM fundamentals through production RAG and agent systems. Built retrieval pipelines, Python agents with MCP tool use, and hybrid retrieval with evaluation metrics.',
      highlights: [
        'LLMs',
        'RAG Pipelines',
        'MCP Protocol',
        'AI Agent Development',
      ],
      links: [
        { label: 'Financial RAG Project', url: 'https://github.com/Amit-Malka/Financial-Hybrid-RAG-System' }
      ]
    },
    {
      type: 'education',
      title: 'Bachelor of Biotechnology - Bio Data',
      company: 'Tel Hai College',
      period: '10/2020 – 10/2023',
      location: 'Israel',
      description:
        'GPA: 85. Combined biological sciences with specialized data analysis coursework.',
      highlights: [
        'Statistics & Data Analysis',
        'Computational Biology',
        'Advanced Python',
        'Bioinformatics Tools',
      ]
    }
  ];

  const riseIn = {
    initial: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: prefersReducedMotion ? 0 : 0.6 },
  };

  return (
    <section id="experience" className="relative scroll-mt-24 bg-bg py-20">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div className="mb-12" {...riseIn}>
          <h2 className="font-display text-4xl lg:text-5xl text-ink mb-4">Experience & Education</h2>
          <p className="text-lg text-muted max-w-2xl">
            My journey through AI development, research, and professional experience
          </p>
        </motion.div>

        <div className="relative border-l border-line pl-8 sm:pl-10">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.title}
              className="relative pb-14 last:pb-0 lg:grid lg:grid-cols-[180px_1fr] lg:gap-10"
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : index * 0.08 }}
            >
              <span
                className="absolute -left-[calc(2rem+5px)] sm:-left-[calc(2.5rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-accent"
                aria-hidden="true"
              />

              <div className="mb-2 lg:mb-0 lg:sticky lg:top-28 lg:self-start">
                <div className="font-display text-lg text-ink">{experience.period}</div>
                <div className="text-xs uppercase tracking-wider text-muted mt-1">{experience.type}</div>
              </div>

              <div>
                <h3 className="font-display text-2xl text-ink mb-1">{experience.title}</h3>
                <div className="text-accent font-medium mb-3">{experience.company}</div>

                <div className="flex items-center gap-1.5 text-sm text-muted mb-4">
                  <MapPin size={14} />
                  {experience.location}
                </div>

                <p className="text-muted leading-relaxed mb-4">{experience.description}</p>

                <ul className="flex flex-wrap gap-2 mb-4">
                  {experience.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="px-2.5 py-1 bg-surface border border-line text-ink rounded-md text-xs"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>

                {experience.links && (
                  <div className="flex flex-wrap items-center gap-4">
                    {experience.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                      >
                        {link.url.includes('github.com') ? <Github size={14} /> : <ExternalLink size={14} />}
                        {link.label}
                      </a>
                    ))}
                    {experience.title === 'MiluimAI - AI for Developers' && (
                      <CertificatePreview pdfHref={MILUIMAI_CERT_PDF} previewSrc={MILUIMAI_CERT_PREVIEW} />
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
