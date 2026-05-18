'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface PullQuoteProps {
  children: ReactNode;
  author?: string;
  highlight?: boolean;
  className?: string;
}

export function PullQuote({ children, author, highlight = false, className = '' }: PullQuoteProps) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative ${className}`}
    >
      {/* Gradient border */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-ageas-purple via-ageas-purple-soft to-ageas-orange rounded-full" />

      {/* Quote content */}
      <div className="pl-8">
        <p className={`
          text-lg lg:text-xl font-serif leading-relaxed
          ${highlight
            ? 'text-ageas-purple-deep dark:text-ageas-orange'
            : 'text-text-primary'
          }
        `}>
          {children}
        </p>

        {author && (
          <footer className="mt-4">
            <cite className="text-sm text-text-secondary not-italic font-medium">
              — {author}
            </cite>
          </footer>
        )}
      </div>
    </motion.blockquote>
  );
}

// Insight callout - for highlighting key data points
interface InsightCalloutProps {
  label: string;
  value: string | number;
  description?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export function InsightCallout({ label, value, description, trend }: InsightCalloutProps) {
  const trendColors = {
    up: 'text-green-600 dark:text-green-400',
    down: 'text-ageas-orange',
    neutral: 'text-ageas-purple dark:text-ageas-orange',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative p-6 rounded-2xl bg-gradient-to-br from-ageas-purple-deep to-ageas-purple overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-ageas-orange blur-3xl" />
        <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-ageas-orange blur-2xl" />
      </div>

      <div className="relative z-10">
        <p className="text-xs uppercase tracking-widest text-white/70/70 font-medium mb-2">
          {label}
        </p>
        <p className={`text-4xl lg:text-5xl font-serif font-light text-white mb-2 ${trend ? trendColors[trend] : ''}`}>
          {value}
        </p>
        {description && (
          <p className="text-sm text-white/70/80">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}

// Stat highlight - for inline statistics
interface StatHighlightProps {
  value: string | number;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

export function StatHighlight({ value, label, size = 'md' }: StatHighlightProps) {
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-3xl lg:text-4xl',
    lg: 'text-4xl lg:text-5xl',
  };

  return (
    <div className="inline-flex flex-col items-center text-center">
      <span className={`${sizeClasses[size]} font-serif font-light text-ageas-purple-deep dark:text-ageas-orange`}>
        {value}
      </span>
      <span className="text-xs uppercase tracking-wider text-text-secondary mt-1">
        {label}
      </span>
    </div>
  );
}
