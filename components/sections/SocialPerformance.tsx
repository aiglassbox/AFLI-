'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { MonthReport } from '@/lib/types';
import { FrostedCard } from '@/components/ui/FrostedCard';
import { CountUp } from '@/components/ui/CountUp';
import { computeDelta } from '@/lib/mom';
import { formatNumber, formatLargeNumber } from '@/lib/format';

interface SocialPerformanceProps {
  current: MonthReport;
  previous: MonthReport | null;
}

const platformColors: Record<string, string> = {
  Facebook: '#1877F2',
  Instagram: '#E4405F',
  LinkedIn: '#0A66C2',
  YouTube: '#FF0000',
};

// Simple SVG icons for platforms
const PlatformIcon = ({ platform, size = 20 }: { platform: string; size?: number }) => {
  const color = platformColors[platform] || '#888';
  // Simple letter-based icons
  return (
    <span
      className="inline-flex items-center justify-center rounded-lg text-white font-bold"
      style={{ width: size, height: size, backgroundColor: color, fontSize: size * 0.5 }}
    >
      {platform.charAt(0)}
    </span>
  );
};

export function SocialPerformance({ current, previous }: SocialPerformanceProps) {
  const fadeUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <section className="py-16 px-6">
      <div className="max-w-[1280px] mx-auto">
        {/* Headline */}
        <motion.h3
          {...fadeUp}
          className="text-xl lg:text-2xl font-serif text-ageas-purple-deep mb-8"
        >
          {current.socialPerformance.commentary.headline}
        </motion.h3>

        {/* Platform Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {current.socialPerformance.platforms.map((platform, index) => {
            const prevPlatform = previous?.socialPerformance.platforms.find(
              (p) => p.platform === platform.platform
            );
            const netChangeDelta = computeDelta(
              platform.netChange,
              prevPlatform?.netChange
            );

            return (
              <motion.div
                key={platform.platform}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface rounded-2xl p-5 border border-border-subtle"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${platformColors[platform.platform]}15` }}
                  >
                    <PlatformIcon platform={platform.platform} size={24}
                    />
                  </div>
                  <span className="font-medium text-text-primary">
                    {platform.platform}
                  </span>
                </div>

                <p className="text-2xl font-semibold text-text-primary mb-1">
                  <CountUp end={platform.followers} format="number" />
                </p>

                <div className="flex items-center gap-2">
                  {platform.netChange >= 0 ? (
                    <TrendingUp size={14} className="text-green-500" />
                  ) : (
                    <TrendingDown size={14} className="text-ageas-orange" />
                  )}
                  <span
                    className={`text-sm font-medium ${
                      platform.netChange >= 0 ? 'text-green-600' : 'text-ageas-orange'
                    }`}
                  >
                    {platform.netChange >= 0 ? '+' : ''}
                    {platform.netChange}
                  </span>
                </div>

                {previous && netChangeDelta.direction !== 'na' && (
                  <p className="text-xs text-text-secondary mt-2">
                    {netChangeDelta.direction === 'up' ? '↑' : '↓'} vs {previous.meta.month}:{' '}
                    {netChangeDelta.direction === 'up' ? 'improved' : 'dropped'} by{' '}
                    {Math.abs(netChangeDelta.absolute ?? 0)}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* KPI Tiles Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {/* Reach (March only) */}
          {current.socialPerformance.reach && (
            <FrostedCard>
              <p className="text-small text-text-secondary uppercase tracking-wider mb-2">
                {current.socialPerformance.reach.label}
              </p>
              <p className="text-3xl font-semibold text-ageas-purple-deep">
                <CountUp
                  end={current.socialPerformance.reach.value}
                  format="compact"
                />
              </p>
            </FrostedCard>
          )}

          {/* Views */}
          <FrostedCard>
            <p className="text-small text-text-secondary uppercase tracking-wider mb-2">
              {current.socialPerformance.views.label}
            </p>
            <p className="text-3xl font-semibold text-ageas-purple-deep">
              <CountUp
                end={current.socialPerformance.views.value}
                format="compact"
              />
            </p>
            {previous && (
              <p className="text-xs text-text-secondary mt-2">
                vs {previous.meta.month}: {formatLargeNumber(previous.socialPerformance.views.value)}
              </p>
            )}
          </FrostedCard>
        </div>

        {/* Commentary Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* YouTube Commentary */}
          <motion.div
            {...fadeUp}
            className="bg-ageas-purple-soft/15 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <PlatformIcon platform="YouTube" size={20} />
              <span className="font-medium text-text-primary">YouTube</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              {current.socialPerformance.commentary.youtube}
            </p>
          </motion.div>

          {/* FB/IG/LinkedIn Commentary */}
          <motion.div
            {...fadeUp}
            transition={{ delay: 0.1 }}
            className="bg-ageas-purple-soft/15 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <PlatformIcon platform="Facebook" size={16} />
              <PlatformIcon platform="Instagram" size={16} />
              <PlatformIcon platform="LinkedIn" size={16} />
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              {current.socialPerformance.commentary.fbIgLinkedIn}
            </p>
          </motion.div>
        </div>

        {/* Metro Cities Table */}
        <motion.div {...fadeUp} className="bg-surface rounded-2xl p-6 border border-border-subtle">
          <h4 className="text-subsection text-text-secondary mb-4">
            Top Metro Cities by Audience Share
          </h4>
          <div className="space-y-3">
            {current.socialPerformance.metroSplit.map((city) => (
              <div key={city.city} className="flex items-center gap-4">
                <span className="w-24 text-sm text-text-primary">{city.city}</span>
                <div className="flex-1 h-6 bg-border-subtle/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-ageas-orange rounded-full transition-all duration-500"
                    style={{ width: `${city.sharePct * 10}%` }}
                  />
                </div>
                <span className="w-12 text-sm text-text-secondary text-right">
                  {city.sharePct}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
