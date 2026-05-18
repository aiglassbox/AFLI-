'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface ChapterHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  id: string;
}

export function ChapterHeader({ number, title, subtitle, id }: ChapterHeaderProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id={id}
      ref={ref}
      className="py-16 lg:py-20 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-ageas-purple-soft/30 via-transparent to-ageas-purple-soft/5" />

      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ageas-purple/20 to-transparent origin-left"
      />

      <div className="max-w-[1280px] mx-auto px-6 relative">
        {/* Layout: Number on left, content on right */}
        <div className="flex items-center gap-8 lg:gap-12">
          {/* Number badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex-shrink-0"
          >
            <span className="
              inline-flex items-center justify-center
              w-20 h-20 lg:w-28 lg:h-28
              rounded-2xl
              bg-ageas-purple-deep
              text-white
              font-serif
              text-4xl lg:text-5xl
              font-light
              shadow-xl shadow-ageas-purple-deep/20
              border-2 border-ageas-orange/30
            ">
              {number}
            </span>
          </motion.div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif text-ageas-purple-deep dark:text-ageas-orange leading-tight">
                {title}
              </h2>
            </motion.div>

            {/* Accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-1 w-24 lg:w-32 mt-4 bg-gradient-to-r from-ageas-orange to-ageas-orange/30 rounded-full origin-left"
            />

            {/* Subtitle */}
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-4 text-sm lg:text-base text-text-secondary"
              >
                {subtitle.split(' · ').map((part, i) => (
                  <span key={i}>
                    {i > 0 && <span className="mx-2 text-ageas-purple/30 dark:text-ageas-orange/30">·</span>}
                    <span className="hover:text-ageas-purple dark:hover:text-ageas-orange transition-colors cursor-default">
                      {part}
                    </span>
                  </span>
                ))}
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
