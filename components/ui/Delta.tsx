'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { computeDelta, DeltaResult, formatDeltaAbsolute, formatDeltaPercent } from '@/lib/mom';

interface DeltaProps {
  current: number;
  previous?: number;
  format?: 'abs' | 'pct' | 'both';
  polarity?: 'normal' | 'inverted';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export function Delta({
  current,
  previous,
  format = 'abs',
  polarity = 'normal',
  size = 'md',
  showIcon = true,
}: DeltaProps) {
  const delta = computeDelta(current, previous);

  if (delta.direction === 'na') {
    return <span className="text-text-secondary">—</span>;
  }

  const isPositive = polarity === 'normal'
    ? delta.direction === 'up'
    : delta.direction === 'down';

  const colorClass = delta.direction === 'flat'
    ? 'text-text-secondary'
    : isPositive
    ? 'text-green-600 dark:text-green-400'
    : 'text-ageas-orange';

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const iconSize = {
    sm: 12,
    md: 14,
    lg: 16,
  };

  const Icon = delta.direction === 'up'
    ? TrendingUp
    : delta.direction === 'down'
    ? TrendingDown
    : Minus;

  let displayValue = '';
  if (format === 'abs') {
    displayValue = formatDeltaAbsolute(delta);
  } else if (format === 'pct') {
    displayValue = formatDeltaPercent(delta);
  } else {
    displayValue = `${formatDeltaAbsolute(delta)} (${formatDeltaPercent(delta)})`;
  }

  return (
    <span className={`inline-flex items-center gap-1 ${colorClass} ${sizeClasses[size]}`}>
      {showIcon && <Icon size={iconSize[size]} />}
      <span>{displayValue}</span>
    </span>
  );
}
