'use client';

import { motion } from 'framer-motion';
import { MonthReport } from '@/lib/types';

interface AdMessagingTrendsProps {
  data: MonthReport;
}

export function AdMessagingTrends({ data }: AdMessagingTrendsProps) {
  const fadeUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <section className="py-16 px-6">
      <div className="max-w-[1280px] mx-auto">
        <motion.h3
          {...fadeUp}
          className="text-subsection text-text-secondary mb-4"
        >
          Key Ad Messaging Trends
        </motion.h3>

        <motion.p
          {...fadeUp}
          transition={{ delay: 0.1 }}
          className="text-text-secondary mb-8 max-w-3xl"
        >
          {data.adMessagingTrends.intro}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.adMessagingTrends.campaigns.map((campaign, index) => (
            <motion.div
              key={`${campaign.brand}-${campaign.campaignName}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface rounded-2xl p-6 border-l-4 border-l-ageas-purple border border-border-subtle"
            >
              <p className="text-xs text-text-secondary uppercase tracking-wider mb-2">
                {campaign.brand}
              </p>
              <h4 className="text-lg font-semibold text-text-primary mb-1">
                {campaign.campaignName}
              </h4>
              <p className="text-sm italic text-ageas-purple-soft mb-4">
                {campaign.tagline}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                {campaign.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
