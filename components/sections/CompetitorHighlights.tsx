'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, MessageCircle, Eye, ChevronDown } from 'lucide-react';
import { MonthReport } from '@/lib/types';
import { formatLargeNumber } from '@/lib/format';

interface CompetitorHighlightsProps {
  data: MonthReport;
}

export function CompetitorHighlights({ data }: CompetitorHighlightsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTier, setExpandedTier] = useState<string | null>(
    data.competitorHighlights[0]?.tier ?? null
  );

  const filteredHighlights = useMemo(() => {
    if (!searchQuery.trim()) return data.competitorHighlights;

    const query = searchQuery.toLowerCase();
    return data.competitorHighlights
      .map((tier) => ({
        ...tier,
        items: tier.items.filter(
          (item) =>
            item.brand.toLowerCase().includes(query) ||
            item.hashtag.toLowerCase().includes(query)
        ),
      }))
      .filter((tier) => tier.items.length > 0);
  }, [data.competitorHighlights, searchQuery]);

  return (
    <section className="py-16 px-6">
      <div className="max-w-[1280px] mx-auto">
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-subsection text-text-secondary mb-6"
        >
          Competitor Content Highlights
        </motion.h3>

        {/* Search */}
        <div className="relative mb-8 max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
          />
          <input
            type="text"
            placeholder="Search campaigns or hashtags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-border-subtle bg-surface text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ageas-purple-soft"
          />
        </div>

        {/* Tier Accordions */}
        <div className="space-y-4">
          {filteredHighlights.map((tier) => {
            const isExpanded = expandedTier === tier.tier;

            return (
              <motion.div
                key={tier.tier}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-border-subtle bg-surface overflow-hidden"
              >
                {/* Header */}
                <button
                  onClick={() => setExpandedTier(isExpanded ? null : tier.tier)}
                  className="w-full flex items-center justify-between p-5 hover:bg-ageas-purple-soft/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-1.5 h-10 rounded-full"
                      style={{ backgroundColor: tier.tierColor }}
                    />
                    <span className="font-medium text-text-primary">{tier.tier}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-text-secondary">
                      {tier.items.length} brands
                    </span>
                    <ChevronDown
                      size={20}
                      className={`text-text-secondary transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      {/* Summary */}
                      <p className="px-5 pb-4 text-sm text-text-secondary">
                        {tier.summary}
                      </p>

                      {/* Campaign Cards Grid */}
                      <div className="p-5 pt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {tier.items.map((item) => (
                          <div
                            key={`${item.brand}-${item.hashtag}`}
                            className="rounded-xl overflow-hidden border border-border-subtle"
                          >
                            {/* Gradient placeholder with hashtag */}
                            <div
                              className="h-32 p-4 flex items-end"
                              style={{
                                background: `linear-gradient(135deg, ${tier.tierColor} 0%, #3D2B5E 100%)`,
                              }}
                            >
                              <p className="text-white text-sm font-medium line-clamp-2">
                                {item.hashtag}
                              </p>
                            </div>

                            {/* Details */}
                            <div className="p-4 bg-surface">
                              <p className="text-xs text-text-secondary uppercase tracking-wider mb-2">
                                {item.brand}
                              </p>

                              <div className="flex flex-wrap gap-2">
                                {item.likes !== undefined && (
                                  <span className="inline-flex items-center gap-1 text-xs text-text-secondary bg-border-subtle/50 px-2 py-1 rounded-full">
                                    <Heart size={12} />
                                    {formatLargeNumber(item.likes)}
                                  </span>
                                )}
                                {item.comments !== undefined && (
                                  <span className="inline-flex items-center gap-1 text-xs text-text-secondary bg-border-subtle/50 px-2 py-1 rounded-full">
                                    <MessageCircle size={12} />
                                    {formatLargeNumber(item.comments)}
                                  </span>
                                )}
                                {item.views !== undefined && (
                                  <span className="inline-flex items-center gap-1 text-xs text-text-secondary bg-border-subtle/50 px-2 py-1 rounded-full">
                                    <Eye size={12} />
                                    {formatLargeNumber(item.views)}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
