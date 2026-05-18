'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, BarChart3, Users } from 'lucide-react';
import { MonthReport } from '@/lib/types';
import { FrostedCard } from '@/components/ui/FrostedCard';
import { CountUp } from '@/components/ui/CountUp';
import { computeDelta } from '@/lib/mom';
import { formatLargeNumber } from '@/lib/format';

interface MoMSnapshotProps {
  current: MonthReport;
  previous: MonthReport | null;
}

export function MoMSnapshot({ current, previous }: MoMSnapshotProps) {
  if (!previous) return null;

  // Compute biggest gain in platform netChange
  const platformGains = current.socialPerformance.platforms.map((p) => {
    const prev = previous.socialPerformance.platforms.find(
      (pp) => pp.platform === p.platform
    );
    return {
      platform: p.platform,
      currentChange: p.netChange,
      previousChange: prev?.netChange ?? 0,
      improvement: p.netChange - (prev?.netChange ?? 0),
    };
  });

  const biggestGain = platformGains.reduce((best, curr) =>
    curr.improvement > best.improvement ? curr : best
  );

  const biggestDrop = platformGains.reduce((worst, curr) =>
    curr.improvement < worst.improvement ? curr : worst
  );

  // Views delta
  const viewsDelta = computeDelta(
    current.socialPerformance.views.value,
    previous.socialPerformance.views.value
  );

  const fadeUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <section className="py-16 px-6 bg-ageas-purple-soft/10">
      <div className="max-w-[1280px] mx-auto">
        <motion.h2
          {...fadeUp}
          className="text-subsection text-text-secondary mb-8"
        >
          {current.meta.month} vs {previous.meta.month} at a Glance
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Biggest Gain */}
          <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
            <FrostedCard borderTop borderTopColor="bg-green-500">
              <div className="flex items-start justify-between mb-4">
                <TrendingUp className="text-green-500" size={24} />
                <span className="text-xs text-text-secondary uppercase">Biggest Gain</span>
              </div>
              <p className="text-2xl font-semibold text-text-primary mb-1">
                {biggestGain.platform}
              </p>
              <p className="text-sm text-text-secondary">
                Net change: <span className="text-green-600 font-medium">
                  {biggestGain.currentChange > 0 ? '+' : ''}{biggestGain.currentChange}
                </span>
              </p>
              <p className="text-xs text-text-secondary mt-2">
                ↑ improved by {biggestGain.improvement} vs {previous.meta.month}
              </p>
            </FrostedCard>
          </motion.div>

          {/* Biggest Drop */}
          <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
            <FrostedCard borderTop borderTopColor="bg-ageas-orange">
              <div className="flex items-start justify-between mb-4">
                <TrendingDown className="text-ageas-orange" size={24} />
                <span className="text-xs text-text-secondary uppercase">Area of Concern</span>
              </div>
              <p className="text-2xl font-semibold text-text-primary mb-1">
                {biggestDrop.platform}
              </p>
              <p className="text-sm text-text-secondary">
                Net change: <span className="text-ageas-orange font-medium">
                  {biggestDrop.currentChange > 0 ? '+' : ''}{biggestDrop.currentChange}
                </span>
              </p>
              <p className="text-xs text-text-secondary mt-2">
                ↓ dropped by {Math.abs(biggestDrop.improvement)} vs {previous.meta.month}
              </p>
            </FrostedCard>
          </motion.div>

          {/* Views Shift */}
          <motion.div {...fadeUp} transition={{ delay: 0.3 }}>
            <FrostedCard borderTop borderTopColor={viewsDelta.direction === 'down' ? 'bg-ageas-orange' : 'bg-green-500'}>
              <div className="flex items-start justify-between mb-4">
                <BarChart3 className={viewsDelta.direction === 'down' ? 'text-ageas-orange' : 'text-green-500'} size={24} />
                <span className="text-xs text-text-secondary uppercase">Views</span>
              </div>
              <p className="text-2xl font-semibold text-text-primary mb-1">
                {viewsDelta.direction === 'down' ? '↓' : '↑'} {viewsDelta.percent !== null ? Math.abs(viewsDelta.percent).toFixed(0) : 0}%
              </p>
              <p className="text-sm text-text-secondary">
                from {formatLargeNumber(previous.socialPerformance.views.value)} to{' '}
                <CountUp end={current.socialPerformance.views.value} format="compact" />
              </p>
            </FrostedCard>
          </motion.div>

          {/* Competition Standing */}
          <motion.div {...fadeUp} transition={{ delay: 0.4 }}>
            <FrostedCard borderTop borderTopColor="bg-ageas-purple">
              <div className="flex items-start justify-between mb-4">
                <Users className="text-ageas-purple" size={24} />
                <span className="text-xs text-text-secondary uppercase">Competition</span>
              </div>
              <p className="text-lg font-medium text-text-primary mb-2">
                Ageas remains 5th of 5 on Facebook content volume
              </p>
              <p className="text-xs text-text-secondary">
                Content count: {current.competitorBenchmark.facebook.find(c => c.name === 'Ageas Federal')?.contentCount ?? 0} posts
              </p>
            </FrostedCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
