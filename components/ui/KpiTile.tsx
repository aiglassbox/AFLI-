'use client';

import { CountUp } from './CountUp';
import { Delta } from './Delta';

interface KpiTileProps {
  label: string;
  value: number;
  previousValue?: number;
  format?: 'number' | 'compact';
  frosted?: boolean;
  className?: string;
}

export function KpiTile({
  label,
  value,
  previousValue,
  format = 'compact',
  frosted = false,
  className = '',
}: KpiTileProps) {
  const baseClasses = frosted
    ? 'frosted-glass rounded-2xl p-6'
    : 'bg-surface rounded-2xl p-6 border border-border-subtle';

  return (
    <div className={`${baseClasses} ${className}`}>
      <p className="text-small text-text-secondary uppercase tracking-wider mb-2">
        {label}
      </p>
      <p className="text-3xl font-semibold text-text-primary">
        <CountUp end={value} format={format} />
      </p>
      {previousValue !== undefined && (
        <div className="mt-2">
          <Delta current={value} previous={previousValue} format="both" size="sm" />
        </div>
      )}
    </div>
  );
}
