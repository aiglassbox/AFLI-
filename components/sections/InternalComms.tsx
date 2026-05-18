'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { MonthReport } from '@/lib/types';

interface InternalCommsProps {
  data: MonthReport;
}

export function InternalComms({ data }: InternalCommsProps) {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const corporateDeckStats = data.meta.month === 'March'
    ? {
        global: [
          { label: 'Customers Worldwide', value: '47M' },
          { label: 'Countries', value: '14' },
          { label: 'Revenue', value: '€17.1bn' },
          { label: 'Employees', value: '50,000+' },
          { label: 'AI Projects', value: '300+' },
        ],
        india: [
          { label: 'AUM', value: '₹20,181 Cr' },
          { label: 'GWP', value: '₹3,073 Cr' },
          { label: 'NBP', value: '₹1,338 Cr' },
          { label: 'Net Profit', value: '₹86 Cr' },
          { label: 'Solvency', value: '270%' },
          { label: 'Claim Settlement', value: '100%' },
          { label: 'Policies Issued', value: '19.71 Lakh+' },
        ],
      }
    : null;

  return (
    <section className="py-16 px-6 bg-surface">
      <div className="max-w-[1280px] mx-auto">
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-subsection text-text-secondary mb-6"
        >
          Internal Communications
        </motion.h3>

        <div className="overflow-x-auto pb-4 -mx-6 px-6">
          <div className="flex gap-4 snap-x snap-mandatory">
            {data.internalComms.map((item, index) => {
              const isExpandable = item.title === 'Corporate Deck' && corporateDeckStats;
              const isExpanded = expandedCard === item.title;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="snap-start flex-shrink-0 w-80"
                >
                  <div
                    className={`
                      rounded-2xl p-6 h-full
                      bg-gradient-to-br from-ageas-purple-deep to-ageas-purple
                      ${isExpandable ? 'cursor-pointer' : ''}
                    `}
                    onClick={() =>
                      isExpandable && setExpandedCard(isExpanded ? null : item.title)
                    }
                  >
                    <h4 className="text-lg font-semibold text-white mb-2">
                      {item.title}
                    </h4>
                    {item.subtitle && (
                      <p className="text-sm text-white/70 mb-3">
                        {item.subtitle}
                      </p>
                    )}
                    {item.description && (
                      <p className="text-sm text-white/80">{item.description}</p>
                    )}
                    {isExpandable && (
                      <div className="flex items-center gap-1 mt-4 text-ageas-orange text-sm">
                        <span>View details</span>
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Expandable Corporate Deck Panel */}
        <AnimatePresence>
          {expandedCard === 'Corporate Deck' && corporateDeckStats && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 overflow-hidden"
            >
              <div className="bg-ageas-purple-soft/10 rounded-2xl p-6">
                <h4 className="text-lg font-semibold text-ageas-purple-deep mb-6">
                  Ageas at a Glance
                </h4>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Global Stats */}
                  <div>
                    <h5 className="text-subsection text-text-secondary mb-4">
                      Global Presence
                    </h5>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {corporateDeckStats.global.map((stat) => (
                        <div key={stat.label} className="bg-surface rounded-xl p-4">
                          <p className="text-2xl font-semibold text-ageas-purple-deep">
                            {stat.value}
                          </p>
                          <p className="text-xs text-text-secondary mt-1">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* India Stats */}
                  <div>
                    <h5 className="text-subsection text-text-secondary mb-4">
                      India Financials
                    </h5>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {corporateDeckStats.india.map((stat) => (
                        <div key={stat.label} className="bg-surface rounded-xl p-4">
                          <p className="text-2xl font-semibold text-ageas-purple-deep">
                            {stat.value}
                          </p>
                          <p className="text-xs text-text-secondary mt-1">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
