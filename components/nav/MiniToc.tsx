'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'deliverables', label: 'Deliverables' },
  { id: 'media-outcomes', label: '360° Media' },
  { id: 'market-moves', label: 'Market Moves' },
  { id: 'media-engagement', label: 'Engagement' },
  { id: 'whats-next', label: "What's Next" },
];

export function MiniToc() {
  const [activeSection, setActiveSection] = useState('overview');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Show after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeIndex = sections.findIndex(s => s.id === activeSection);
  const progress = ((activeIndex + 1) / sections.length) * 100;

  return (
    <motion.nav
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        y: isVisible ? 0 : 20,
      }}
      transition={{ duration: 0.3 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-1 z-40 no-print bg-surface/90 backdrop-blur-lg rounded-full px-2 py-2 shadow-lg border border-border-subtle"
    >
      {sections.map(({ id, label }, index) => {
        const isActive = activeSection === id;
        const isPast = index < activeIndex;

        return (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className="group relative flex items-center justify-center"
            aria-label={`Jump to ${label}`}
          >
            {/* Dot */}
            <div
              className={`
                w-2.5 h-2.5 rounded-full transition-all duration-300
                ${isActive
                  ? 'bg-ageas-purple scale-125'
                  : isPast
                    ? 'bg-ageas-purple/40'
                    : 'bg-border-subtle group-hover:bg-ageas-purple-soft'
                }
              `}
            />

            {/* Tooltip */}
            <span
              className={`
                absolute bottom-full mb-2 px-2 py-1 rounded text-xs font-medium
                bg-ageas-purple-deep text-white whitespace-nowrap
                opacity-0 group-hover:opacity-100 transition-opacity
                pointer-events-none
              `}
            >
              {label}
            </span>

            {/* Connector line */}
            {index < sections.length - 1 && (
              <div
                className={`
                  w-4 h-0.5 mx-0.5 rounded-full transition-colors duration-300
                  ${isPast ? 'bg-ageas-purple/40' : 'bg-border-subtle'}
                `}
              />
            )}
          </button>
        );
      })}
    </motion.nav>
  );
}
