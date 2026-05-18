'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { MonthReport } from '@/lib/types';

interface OrmProps {
  current: MonthReport;
  previous: MonthReport | null;
}

const platformColors: Record<string, string> = {
  Instagram: '#7DC4E8',
  Facebook: '#3D2B5E',
  LinkedIn: '#5B3F8E',
  YouTube: '#7B5FB0',
};

export function Orm({ current, previous }: OrmProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const chartData = current.orm.platformShare.map((item) => ({
    name: item.platform,
    value: item.sharePct,
    color: platformColors[item.platform] || '#ccc',
  }));

  const fadeUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  // Compute MoM changes for platform share
  const momChanges = previous
    ? current.orm.platformShare.map((curr) => {
        const prev = previous.orm.platformShare.find(
          (p) => p.platform === curr.platform
        );
        return {
          platform: curr.platform,
          current: curr.sharePct,
          previous: prev?.sharePct,
          change: prev ? curr.sharePct - prev.sharePct : null,
        };
      })
    : [];

  return (
    <section className="py-16 px-6 bg-surface">
      <div className="max-w-[1280px] mx-auto">
        <motion.h3
          {...fadeUp}
          className="text-subsection text-text-secondary mb-2"
        >
          Online Reputation & Sentiment
        </motion.h3>
        <motion.p
          {...fadeUp}
          transition={{ delay: 0.1 }}
          className="text-lg font-medium text-ageas-purple-deep mb-8"
        >
          {current.orm.headlineMonth}
        </motion.p>

        <motion.p
          {...fadeUp}
          className="text-text-secondary mb-8 max-w-2xl"
        >
          {current.orm.intro}
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Donut Chart */}
          <motion.div
            {...fadeUp}
            className="bg-ageas-purple-soft/10 rounded-2xl p-6"
          >
            <h4 className="text-subsection text-text-secondary mb-4">
              Platform Engagement Share
            </h4>
            <div className="h-64 relative">
              {mounted ? (
                <ResponsiveContainer width="100%" height={256} minWidth={200}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => `${value}%`}
                      contentStyle={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border-subtle)',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-[200px] h-[200px] rounded-full border-4 border-ageas-purple-soft/20 animate-pulse" />
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-2xl font-semibold text-text-primary">100%</span>
              </div>
            </div>
            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {chartData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-text-secondary">
                    {item.name} ({item.value}%)
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Sentiment Table */}
          <motion.div
            {...fadeUp}
            transition={{ delay: 0.1 }}
            className="overflow-x-auto"
          >
            <h4 className="text-subsection text-text-secondary mb-4">
              Sentiment by Platform
            </h4>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className="text-left p-3 text-xs font-medium text-text-secondary uppercase">
                    Platform
                  </th>
                  <th className="text-left p-3 text-xs font-medium text-text-secondary uppercase">
                    Key Enquiries
                  </th>
                  <th className="text-center p-3 text-xs font-medium text-text-secondary uppercase">
                    Negative
                  </th>
                  <th className="text-center p-3 text-xs font-medium text-text-secondary uppercase">
                    Positive
                  </th>
                </tr>
              </thead>
              <tbody>
                {current.orm.platformDetail.map((platform) => (
                  <tr key={platform.platform} className="border-b border-border-subtle">
                    <td className="p-3 font-medium text-text-primary">
                      {platform.platform}
                    </td>
                    <td className="p-3 text-sm text-text-secondary max-w-xs">
                      {platform.keyEnquiries}
                    </td>
                    <td className="p-3">
                      <div className="flex flex-col items-center">
                        <div className="w-full h-2 bg-border-subtle/50 rounded-full overflow-hidden mb-1">
                          <div
                            className="h-full bg-ageas-orange rounded-full"
                            style={{
                              width: `${parseInt(platform.negativeCommentsRange) * 3}%`,
                            }}
                          />
                        </div>
                        <span className="text-xs text-text-secondary">
                          {platform.negativeCommentsRange}
                        </span>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="flex flex-col items-center">
                        <div className="w-full h-2 bg-border-subtle/50 rounded-full overflow-hidden mb-1">
                          <div
                            className="h-full bg-ageas-orange rounded-full"
                            style={{
                              width: `${parseInt(platform.positiveCommentsRange)}%`,
                            }}
                          />
                        </div>
                        <span className="text-xs text-text-secondary">
                          {platform.positiveCommentsRange}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>

        {/* Summary and Bullets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            {...fadeUp}
            className="bg-ageas-purple-soft/15 rounded-2xl p-6"
          >
            <p className="text-text-secondary leading-relaxed">
              {current.orm.summary}
            </p>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
            <ul className="space-y-3">
              {current.orm.bullets.map((bullet, index) => (
                <li key={index} className="flex gap-3">
                  <span className="w-2 h-2 rounded-full bg-ageas-purple mt-2 flex-shrink-0" />
                  <span className="text-sm text-text-secondary">{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* MoM Comparison Callout */}
        {previous && momChanges.length > 0 && (
          <motion.div
            {...fadeUp}
            className="mt-8 bg-ageas-purple-deep/5 rounded-2xl p-6 border border-ageas-purple/20"
          >
            <h4 className="text-subsection text-ageas-purple-deep mb-4">
              Compared to {previous.meta.month}
            </h4>
            <div className="flex flex-wrap gap-4">
              {momChanges
                .filter((m) => m.change !== null)
                .map((m) => (
                  <div
                    key={m.platform}
                    className="bg-surface rounded-xl px-4 py-2 border border-border-subtle"
                  >
                    <span className="text-sm text-text-primary font-medium">
                      {m.platform}:{' '}
                    </span>
                    <span
                      className={`text-sm ${
                        m.change! > 0 ? 'text-green-600' : 'text-ageas-orange'
                      }`}
                    >
                      {m.previous}% → {m.current}%{' '}
                      ({m.change! > 0 ? '+' : ''}
                      {m.change!.toFixed(1)}%)
                    </span>
                  </div>
                ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
