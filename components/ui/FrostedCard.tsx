'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface FrostedCardProps {
  children: ReactNode;
  className?: string;
  borderTop?: boolean;
  borderTopColor?: string;
  variant?: 'default' | 'gradient' | 'elevated' | 'highlight';
  hover?: boolean;
  delay?: number;
}

export function FrostedCard({
  children,
  className = '',
  borderTop = false,
  borderTopColor = 'bg-ageas-purple',
  variant = 'default',
  hover = true,
  delay = 0,
}: FrostedCardProps) {
  const baseClasses = `
    relative
    rounded-2xl
    p-6
    transition-all
    duration-300
    ${hover ? 'card-hover' : ''}
  `;

  const variantClasses = {
    default: 'frosted-glass',
    gradient: 'gradient-border bg-surface',
    elevated: 'bg-surface shadow-xl shadow-ageas-purple-deep/5 dark:shadow-black/20 border border-border-subtle',
    highlight: 'bg-gradient-to-br from-ageas-purple-soft/20 to-ageas-orange/10 dark:from-ageas-purple/10 dark:to-ageas-orange/10 border border-ageas-purple/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {borderTop && (
        <div className={`absolute top-0 left-6 right-6 h-1 ${borderTopColor} rounded-full`} />
      )}

      {/* Subtle inner glow for highlight variant */}
      {variant === 'highlight' && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent pointer-events-none" />
      )}

      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}

// Specialized card for KPI display with animated number
interface KpiCardProps {
  label: string;
  value: string | number;
  delta?: {
    value: number;
    direction: 'up' | 'down';
  };
  icon?: ReactNode;
  variant?: 'default' | 'gradient' | 'elevated' | 'highlight';
}

export function KpiCard({ label, value, delta, icon, variant = 'default' }: KpiCardProps) {
  return (
    <FrostedCard variant={variant}>
      <div className="flex items-start justify-between mb-3">
        {icon && (
          <div className="w-10 h-10 rounded-xl bg-ageas-purple/10 dark:bg-ageas-purple/20 flex items-center justify-center text-ageas-purple dark:text-ageas-orange">
            {icon}
          </div>
        )}
        <span className="text-xs text-text-secondary uppercase tracking-wider font-medium">
          {label}
        </span>
      </div>

      <p className="text-3xl font-semibold text-text-primary tracking-tight">
        {value}
      </p>

      {delta && (
        <div className="mt-3 flex items-center gap-2">
          <span className={`
            text-sm font-medium
            ${delta.direction === 'up' ? 'text-green-600 dark:text-green-400' : 'text-ageas-orange'}
          `}>
            {delta.direction === 'up' ? '↑' : '↓'} {Math.abs(delta.value)}%
          </span>
          <span className="text-xs text-text-secondary">vs last month</span>
        </div>
      )}
    </FrostedCard>
  );
}
