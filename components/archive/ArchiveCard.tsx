'use client';

import Link from 'next/link';
import { MonthReport } from '@/lib/types';
import { formatLargeNumber } from '@/lib/format';

interface ArchiveCardProps {
  month: MonthReport;
}

export function ArchiveCard({ month }: ArchiveCardProps) {
  const totalFollowers = month.socialPerformance.platforms.reduce(
    (sum, p) => sum + p.followers,
    0
  );

  const avgPositiveSentiment =
    month.orm.platformDetail.reduce((sum, p) => {
      const match = p.positiveCommentsRange.match(/(\d+)/);
      return sum + (match ? parseInt(match[1]) : 0);
    }, 0) / month.orm.platformDetail.length;

  return (
    <Link href={`/${month.meta.slug}`} className="group block">
      <article className="bg-surface rounded-2xl border border-border-subtle overflow-hidden hover:shadow-lg hover:border-ageas-purple-soft transition-all">
        <div className="bg-gradient-to-br from-ageas-purple-deep to-ageas-purple p-6">
          <p className="text-4xl font-serif text-ageas-orange mb-1">
            {month.meta.month}
          </p>
          <p className="text-sm text-white/70">{month.meta.year}</p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <p className="text-lg font-semibold text-ageas-purple-deep">
                {formatLargeNumber(totalFollowers)}
              </p>
              <p className="text-xs text-text-secondary">Total Followers</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-ageas-purple-deep">
                {formatLargeNumber(month.socialPerformance.views.value)}
              </p>
              <p className="text-xs text-text-secondary">Views</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-ageas-purple-deep">
                {avgPositiveSentiment.toFixed(0)}%
              </p>
              <p className="text-xs text-text-secondary">Positive</p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border-subtle">
            <span className="text-sm text-ageas-purple group-hover:text-ageas-purple-soft transition-colors">
              View report →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
