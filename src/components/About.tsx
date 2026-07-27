import React from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const About: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const riseIn = {
    initial: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: prefersReducedMotion ? 0 : 0.6 },
  };

  return (
    <section id="about" className="relative scroll-mt-24 bg-bg py-20">
      <div className="mx-auto max-w-3xl px-6">
        <motion.h2 className="font-display text-4xl lg:text-5xl text-ink mb-12" {...riseIn}>
          About Me
        </motion.h2>
        <motion.div className="space-y-6" {...riseIn}>
          <p className="text-xl text-ink leading-relaxed">
            I started in biotechnology and data analysis, working with high-dimensional biological data.
            That foundation led into AI — building systems that turn complex information into clear answers.
          </p>
          <p className="text-lg text-muted leading-relaxed">
            I focus on LLMs, RAG systems, and AI agents. Recently I took 2nd place at the Soroka Hospital
            hackathon with ResiPlanAI, an AI-powered residency planning platform.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
