'use client';

import { motion } from 'framer-motion';
import { MonthReport } from '@/lib/types';

interface MediaEngagementProps {
  data: MonthReport;
}

// Generate a gradient based on index for variety
const gradients = [
  'from-ageas-purple to-ageas-purple-deep',
  'from-ageas-purple to-ageas-purple-deep',
  'from-ageas-purple-soft to-ageas-purple-deep',
  'from-ageas-purple-soft to-ageas-purple',
];

export function MediaEngagement({ data }: MediaEngagementProps) {
  const fadeUp = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <section id="media-engagement" className="py-16 px-6 bg-surface">
      <div className="max-w-[1280px] mx-auto">
        <motion.h3
          {...fadeUp}
          className="text-subsection text-text-secondary mb-8"
        >
          Media Engagement Highlights
        </motion.h3>

        <div className="space-y-6">
          {data.mediaEngagement.map((item, index) => (
            <motion.div
              key={`${item.brand}-${item.campaignName}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-border-subtle overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Left: Gradient cover */}
                <div
                  className={`
                    lg:w-2/5 p-8 flex items-center justify-center min-h-[200px]
                    bg-gradient-to-br ${gradients[index % gradients.length]}
                  `}
                >
                  <h4 className="text-2xl lg:text-3xl font-serif text-white text-center">
                    {item.campaignName}
                  </h4>
                </div>

                {/* Right: Details */}
                <div className="lg:w-3/5 p-8 bg-surface">
                  <p className="text-xs text-text-secondary uppercase tracking-wider mb-3">
                    {item.brand}
                  </p>
                  <h5 className="text-sm font-medium text-text-secondary uppercase mb-4">
                    Significance
                  </h5>
                  <p className="text-text-primary leading-relaxed">
                    {item.significance}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
