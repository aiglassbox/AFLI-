'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { MonthReport } from '@/lib/types';

interface MarketMovesProps {
  data: MonthReport;
}

export function MarketMoves({ data }: MarketMovesProps) {
  const fadeUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <section id="market-moves" className="py-16 px-6">
      <div className="max-w-[1280px] mx-auto">
        <motion.h3
          {...fadeUp}
          className="text-subsection text-text-secondary mb-8"
        >
          Market Moves
        </motion.h3>

        <div className="space-y-6">
          {data.marketMoves.map((move, index) => {
            // Check if this is the "Living Benefits" stat card
            const isLivingBenefits = move.whatHappened.includes('67%');

            return (
              <motion.div
                key={move.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface rounded-2xl p-6 lg:p-8 border-l-4 border-l-ageas-purple-deep border border-border-subtle"
              >
                {/* Label Tag */}
                <span className="inline-block px-3 py-1 rounded-full bg-ageas-orange/10 text-ageas-orange text-xs font-medium uppercase tracking-wider mb-4">
                  {move.label}
                </span>

                {/* Title */}
                <h4 className="text-xl lg:text-2xl font-serif text-ageas-purple-deep mb-6">
                  {move.title}
                </h4>

                {/* Special display for 67% stat */}
                {isLivingBenefits && (
                  <div className="mb-6 p-6 bg-ageas-purple-soft/15 rounded-xl text-center">
                    <p className="text-6xl lg:text-8xl font-bold text-ageas-purple-deep">
                      67%
                    </p>
                    <p className="text-text-secondary mt-2">
                      of insurance buyers under 40 now prioritize &quot;Living Benefits&quot;
                    </p>
                  </div>
                )}

                {/* Three-column body */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div>
                    <h5 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-2">
                      What Happened
                    </h5>
                    <p className="text-sm text-text-primary leading-relaxed">
                      {move.whatHappened}
                    </p>
                  </div>
                  <div>
                    <h5 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-2">
                      Why It Matters
                    </h5>
                    <p className="text-sm text-text-primary leading-relaxed">
                      {move.whyItMatters}
                    </p>
                  </div>
                  <div>
                    <h5 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-2">
                      Key Takeaway
                    </h5>
                    <p className="text-sm text-text-primary leading-relaxed">
                      {move.keyTakeaway}
                    </p>
                  </div>
                </div>

                {/* Source Link */}
                {move.sourceUrl && (
                  <a
                    href={move.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-6 text-sm text-ageas-purple hover:text-ageas-purple-soft transition-colors"
                  >
                    Source <ExternalLink size={14} />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
