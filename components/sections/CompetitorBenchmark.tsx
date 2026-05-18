'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { MonthReport, BenchmarkTier } from '@/lib/types';
import { formatNumber } from '@/lib/format';
import { PullQuote } from '@/components/ui/PullQuote';

interface CompetitorBenchmarkProps {
  current: MonthReport;
  previous: MonthReport | null;
}

type Tab = 'facebook' | 'instagram' | 'linkedinYoutube';
type SortField = string;
type SortDir = 'asc' | 'desc';

const tierColors: Record<BenchmarkTier, { bg: string; text: string; border: string }> = {
  leader: { bg: 'bg-green-500/10', text: 'text-green-600 dark:text-green-400', border: 'border-green-500' },
  strong: { bg: 'bg-lime-500/10', text: 'text-lime-600 dark:text-lime-400', border: 'border-lime-500' },
  mid: { bg: 'bg-yellow-500/10', text: 'text-yellow-600 dark:text-yellow-400', border: 'border-yellow-500' },
  weak: { bg: 'bg-orange-500/10', text: 'text-orange-600 dark:text-orange-400', border: 'border-orange-500' },
  lagging: { bg: 'bg-red-500/10', text: 'text-red-600 dark:text-red-400', border: 'border-red-500' },
};

const tierLabels: Record<BenchmarkTier, string> = {
  leader: 'Leader',
  strong: 'Strong',
  mid: 'Mid-tier',
  weak: 'Weak',
  lagging: 'Lagging',
};

export function CompetitorBenchmark({ current, previous }: CompetitorBenchmarkProps) {
  const [activeTab, setActiveTab] = useState<Tab>('facebook');
  const [sortField, setSortField] = useState<SortField>('followers');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return <ArrowUpDown size={12} className="text-text-secondary opacity-50" />;
    return sortDir === 'asc' ? (
      <ArrowUp size={12} className="text-ageas-purple dark:text-ageas-orange" />
    ) : (
      <ArrowDown size={12} className="text-ageas-purple dark:text-ageas-orange" />
    );
  };

  const sortedFacebook = useMemo(() => {
    const data = [...current.competitorBenchmark.facebook];
    data.sort((a, b) => {
      const aVal = (a as any)[sortField] ?? 0;
      const bVal = (b as any)[sortField] ?? 0;
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });
    return data;
  }, [current.competitorBenchmark.facebook, sortField, sortDir]);

  const sortedInstagram = useMemo(() => {
    const data = [...current.competitorBenchmark.instagram];
    data.sort((a, b) => {
      const aVal = (a as any)[sortField] ?? 0;
      const bVal = (b as any)[sortField] ?? 0;
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });
    return data;
  }, [current.competitorBenchmark.instagram, sortField, sortDir]);

  const sortedLinkedInYoutube = useMemo(() => {
    const data = [...current.competitorBenchmark.linkedinYoutube];
    data.sort((a, b) => {
      const aVal = (a as any)[sortField] ?? 0;
      const bVal = (b as any)[sortField] ?? 0;
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });
    return data;
  }, [current.competitorBenchmark.linkedinYoutube, sortField, sortDir]);

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'facebook', label: 'Facebook', icon: 'F' },
    { id: 'instagram', label: 'Instagram', icon: 'I' },
    { id: 'linkedinYoutube', label: 'LinkedIn & YouTube', icon: 'L' },
  ];

  const TableHeader = ({ children, field, align = 'right' }: { children: React.ReactNode; field?: string; align?: 'left' | 'right' }) => (
    <th
      className={`
        p-4 text-xs font-semibold uppercase tracking-wider
        ${align === 'left' ? 'text-left' : 'text-right'}
        ${field ? 'cursor-pointer hover:text-ageas-purple dark:hover:text-ageas-orange transition-colors' : ''}
      `}
      onClick={field ? () => handleSort(field) : undefined}
    >
      <span className={`inline-flex items-center gap-2 ${align === 'right' ? 'justify-end' : ''}`}>
        {children}
        {field && <SortIcon field={field} />}
      </span>
    </th>
  );

  return (
    <section className="py-16 px-6 bg-surface">
      <div className="max-w-[1280px] mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h3 className="text-subsection text-text-secondary mb-2">
            Competitive Benchmark
          </h3>
          <p className="text-sm text-text-secondary/70">
            How Ageas Federal stacks against key competitors across social platforms
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 mb-8 overflow-x-auto pb-2"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSortField('followers');
              }}
              className={`
                group relative px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300
                ${activeTab === tab.id
                  ? 'bg-ageas-purple text-white shadow-lg shadow-ageas-purple/20'
                  : 'bg-border-subtle/30 text-text-primary hover:bg-ageas-purple-soft/15 dark:hover:bg-ageas-purple/10'
                }
              `}
            >
              <span className="flex items-center gap-2">
                <span className={`
                  w-5 h-5 rounded text-xs font-bold flex items-center justify-center
                  ${activeTab === tab.id ? 'bg-white/20' : 'bg-ageas-purple/10 dark:bg-ageas-purple/10'}
                `}>
                  {tab.icon}
                </span>
                {tab.label}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Table container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-border-subtle overflow-hidden bg-surface shadow-sm"
        >
          {/* Facebook Table */}
          {activeTab === 'facebook' && (
            <div className="overflow-x-auto">
              <table className="w-full table-editorial">
                <thead>
                  <tr className="bg-gradient-to-r from-ageas-purple-soft/30 to-ageas-purple-soft/10 dark:from-ageas-purple/5 dark:to-ageas-purple/5 border-b border-border-subtle">
                    <TableHeader align="left">Brand</TableHeader>
                    <TableHeader field="followers">Followers</TableHeader>
                    <TableHeader field="pageLikes">Page Likes</TableHeader>
                    <TableHeader field="pageLikesChange">Change</TableHeader>
                    <TableHeader field="contentCount">Posts</TableHeader>
                    <th className="p-4 text-xs font-semibold text-right uppercase tracking-wider">Tier</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedFacebook.map((row, idx) => {
                    const isAgeas = row.name === 'Ageas Federal';
                    const tier = tierColors[row.tier];
                    return (
                      <motion.tr
                        key={row.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`
                          border-b border-border-subtle/50 last:border-b-0
                          transition-colors duration-200
                          ${isAgeas ? `${tier.bg} border-l-4 ${tier.border}` : 'hover:bg-ageas-purple-soft/5 dark:hover:bg-ageas-purple/5'}
                        `}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <span
                              className={`
                                w-9 h-9 rounded-xl flex items-center justify-center text-sm font-semibold
                                ${tier.bg} ${tier.text}
                              `}
                            >
                              {row.name.charAt(0)}
                            </span>
                            <span className={`text-text-primary ${isAgeas ? 'font-semibold' : 'font-medium'}`}>
                              {row.name}
                            </span>
                          </div>
                        </td>
                        <td className={`text-right p-4 font-mono text-sm ${isAgeas ? 'font-semibold' : ''}`}>
                          {formatNumber(row.followers)}
                        </td>
                        <td className={`text-right p-4 font-mono text-sm ${isAgeas ? 'font-semibold' : ''}`}>
                          {row.pageLikes ? formatNumber(row.pageLikes) : '—'}
                        </td>
                        <td className={`text-right p-4 font-mono text-sm ${isAgeas ? 'font-semibold' : ''}`}>
                          {row.pageLikesChange !== undefined ? (
                            <span className={row.pageLikesChange >= 0 ? 'text-green-600 dark:text-green-400' : 'text-ageas-orange'}>
                              {row.pageLikesChange >= 0 ? '+' : ''}
                              {formatNumber(row.pageLikesChange)}
                            </span>
                          ) : (
                            <span className="text-text-secondary">—</span>
                          )}
                        </td>
                        <td className={`text-right p-4 font-mono text-sm ${isAgeas ? 'font-semibold' : ''}`}>
                          {row.contentCount}
                        </td>
                        <td className="text-right p-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${tier.bg} ${tier.text}`}>
                            {tierLabels[row.tier]}
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Instagram Table */}
          {activeTab === 'instagram' && (
            <div className="overflow-x-auto">
              <table className="w-full table-editorial">
                <thead>
                  <tr className="bg-gradient-to-r from-ageas-purple-soft/30 to-ageas-purple-soft/10 dark:from-ageas-purple/5 dark:to-ageas-purple/5 border-b border-border-subtle">
                    <TableHeader align="left">Brand</TableHeader>
                    <TableHeader field="followers">Followers</TableHeader>
                    <TableHeader field="followerChange">Change</TableHeader>
                    <TableHeader field="contentCount">Posts</TableHeader>
                    <th className="p-4 text-xs font-semibold text-right uppercase tracking-wider">Tier</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedInstagram.map((row, idx) => {
                    const isAgeas = row.name === 'Ageas Federal';
                    const tier = tierColors[row.tier];
                    return (
                      <motion.tr
                        key={row.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`
                          border-b border-border-subtle/50 last:border-b-0
                          transition-colors duration-200
                          ${isAgeas ? `${tier.bg} border-l-4 ${tier.border}` : 'hover:bg-ageas-purple-soft/5 dark:hover:bg-ageas-purple/5'}
                        `}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <span
                              className={`
                                w-9 h-9 rounded-xl flex items-center justify-center text-sm font-semibold
                                ${tier.bg} ${tier.text}
                              `}
                            >
                              {row.name.charAt(0)}
                            </span>
                            <span className={`text-text-primary ${isAgeas ? 'font-semibold' : 'font-medium'}`}>
                              {row.name}
                            </span>
                          </div>
                        </td>
                        <td className={`text-right p-4 font-mono text-sm ${isAgeas ? 'font-semibold' : ''}`}>
                          {formatNumber(row.followers)}
                        </td>
                        <td className={`text-right p-4 font-mono text-sm ${isAgeas ? 'font-semibold' : ''}`}>
                          {row.followerChange !== undefined ? (
                            <span className={row.followerChange >= 0 ? 'text-green-600 dark:text-green-400' : 'text-ageas-orange'}>
                              {row.followerChange >= 0 ? '+' : ''}
                              {formatNumber(row.followerChange)}
                            </span>
                          ) : (
                            <span className="text-text-secondary">—</span>
                          )}
                        </td>
                        <td className={`text-right p-4 font-mono text-sm ${isAgeas ? 'font-semibold' : ''}`}>
                          {row.contentCount}
                        </td>
                        <td className="text-right p-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${tier.bg} ${tier.text}`}>
                            {tierLabels[row.tier]}
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* LinkedIn & YouTube Table */}
          {activeTab === 'linkedinYoutube' && (
            <div className="overflow-x-auto">
              <table className="w-full table-editorial">
                <thead>
                  <tr className="bg-gradient-to-r from-ageas-purple-soft/30 to-ageas-purple-soft/10 dark:from-ageas-purple/5 dark:to-ageas-purple/5 border-b border-border-subtle">
                    <TableHeader align="left">Brand</TableHeader>
                    <TableHeader field="linkedinSubs">LinkedIn</TableHeader>
                    <TableHeader field="youtubeSubs">YouTube</TableHeader>
                    <th className="p-4 text-xs font-semibold text-right uppercase tracking-wider">Tier</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedLinkedInYoutube.map((row, idx) => {
                    const isAgeas = row.name === 'Ageas Federal';
                    const tier = tierColors[row.tier];
                    return (
                      <motion.tr
                        key={row.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`
                          border-b border-border-subtle/50 last:border-b-0
                          transition-colors duration-200
                          ${isAgeas ? `${tier.bg} border-l-4 ${tier.border}` : 'hover:bg-ageas-purple-soft/5 dark:hover:bg-ageas-purple/5'}
                        `}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <span
                              className={`
                                w-9 h-9 rounded-xl flex items-center justify-center text-sm font-semibold
                                ${tier.bg} ${tier.text}
                              `}
                            >
                              {row.name.charAt(0)}
                            </span>
                            <span className={`text-text-primary ${isAgeas ? 'font-semibold' : 'font-medium'}`}>
                              {row.name}
                            </span>
                          </div>
                        </td>
                        <td className={`text-right p-4 font-mono text-sm ${isAgeas ? 'font-semibold' : ''}`}>
                          {formatNumber(row.linkedinSubs)}
                        </td>
                        <td className={`text-right p-4 font-mono text-sm ${isAgeas ? 'font-semibold' : ''}`}>
                          {formatNumber(row.youtubeSubs)}
                        </td>
                        <td className="text-right p-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${tier.bg} ${tier.text}`}>
                            {tierLabels[row.tier]}
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Insight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <PullQuote highlight>
            Ageas currently underindexes across platforms, signaling a clear opportunity to sharpen its social play and close the gap with competitors.
          </PullQuote>
        </motion.div>
      </div>
    </section>
  );
}
