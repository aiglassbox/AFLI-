'use client';

import { motion } from 'framer-motion';
import { MonthReport } from '@/lib/types';

interface UpcomingPrioritiesProps {
  data: MonthReport;
}

const laneColors: Record<string, string> = {
  HERO: 'bg-ageas-purple-deep',
  HUB: 'bg-ageas-purple',
  HYGIENE: 'bg-ageas-orange',
};

export function UpcomingPriorities({ data }: UpcomingPrioritiesProps) {
  const { upcomingPriorities } = data;

  const fadeUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <section id="whats-next" className="py-16 px-6">
      <div className="max-w-[1280px] mx-auto">
        <motion.h3
          {...fadeUp}
          className="text-subsection text-text-secondary mb-2"
        >
          Upcoming Priorities
        </motion.h3>
        <motion.p
          {...fadeUp}
          transition={{ delay: 0.1 }}
          className="text-xl font-semibold text-ageas-purple-deep mb-8"
        >
          {upcomingPriorities.windowLabel}
        </motion.p>

        {/* Kanban Grid */}
        <motion.div
          {...fadeUp}
          className="overflow-x-auto"
        >
          <div className="min-w-[600px]">
            {/* Header Row */}
            <div className="grid grid-cols-[120px_1fr_1fr] gap-4 mb-4">
              <div />
              <div className="text-center font-medium text-text-primary py-3 bg-ageas-purple-soft/15 rounded-xl">
                {upcomingPriorities.leftMonth}
              </div>
              <div className="text-center font-medium text-text-primary py-3 bg-ageas-purple-soft/15 rounded-xl">
                {upcomingPriorities.rightMonth}
              </div>
            </div>

            {/* Swim Lanes */}
            {upcomingPriorities.rows.map((row, rowIndex) => (
              <div
                key={row.lane}
                className={`grid grid-cols-[120px_1fr_1fr] gap-4 ${
                  rowIndex < upcomingPriorities.rows.length - 1
                    ? 'border-b border-border-subtle pb-4 mb-4'
                    : ''
                }`}
              >
                {/* Lane Label */}
                <div className="flex items-start">
                  <span
                    className={`
                      inline-block px-3 py-2 rounded-lg text-white text-xs font-medium uppercase tracking-wider
                      ${laneColors[row.lane] || 'bg-ageas-purple'}
                    `}
                  >
                    {row.lane}
                  </span>
                </div>

                {/* Left Month Items */}
                <div className="space-y-2">
                  {row.leftItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-surface rounded-lg p-3 border-l-4 border-l-ageas-purple border border-border-subtle text-sm text-text-primary"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                {/* Right Month Items */}
                <div className="space-y-2">
                  {row.rightItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-surface rounded-lg p-3 border-l-4 border-l-ageas-purple border border-border-subtle text-sm text-text-primary"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
