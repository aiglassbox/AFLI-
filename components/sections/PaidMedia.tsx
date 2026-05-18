'use client';

import { motion } from 'framer-motion';
import { MonthReport } from '@/lib/types';
import { formatNumber } from '@/lib/format';
import { KpiTile } from '@/components/ui/KpiTile';

interface PaidMediaProps {
  data: MonthReport;
}

export function PaidMedia({ data }: PaidMediaProps) {
  if (!data.paidMedia) return null;

  const { paidMedia } = data;

  return (
    <section className="py-16 px-6 bg-surface">
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-subsection text-text-secondary mb-2">
            {paidMedia.title}
          </h3>
          <p className="text-xl font-semibold text-ageas-purple-deep mb-8">
            {paidMedia.subtitle}
          </p>
        </motion.div>

        {/* Data Table */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="overflow-x-auto rounded-2xl border border-border-subtle mb-8"
        >
          <table className="w-full">
            <thead>
              <tr className="bg-ageas-purple-soft/10">
                <th className="text-left p-4 text-xs font-medium text-text-secondary uppercase">
                  Publisher
                </th>
                <th className="text-right p-4 text-xs font-medium text-text-secondary uppercase">
                  Impressions
                </th>
                <th className="text-right p-4 text-xs font-medium text-text-secondary uppercase">
                  Delivery %
                </th>
                <th className="text-right p-4 text-xs font-medium text-text-secondary uppercase">
                  Reach
                </th>
                <th className="text-right p-4 text-xs font-medium text-text-secondary uppercase">
                  Freq
                </th>
                <th className="text-right p-4 text-xs font-medium text-text-secondary uppercase">
                  Clicks
                </th>
                <th className="text-right p-4 text-xs font-medium text-text-secondary uppercase">
                  CTR
                </th>
                <th className="text-right p-4 text-xs font-medium text-text-secondary uppercase">
                  Click Del %
                </th>
              </tr>
            </thead>
            <tbody>
              {paidMedia.rows.map((row) => (
                <tr key={row.publisher} className="border-t border-border-subtle">
                  <td className="p-4 text-text-primary">{row.publisher}</td>
                  <td className="p-4 text-right text-text-primary">
                    {formatNumber(row.impressions)}
                  </td>
                  <td className="p-4 text-right text-text-primary">
                    {row.impressionDeliveryPct.toFixed(2)}%
                  </td>
                  <td className="p-4 text-right text-text-primary">
                    {formatNumber(row.reach)}
                  </td>
                  <td className="p-4 text-right text-text-primary">{row.frequency}</td>
                  <td className="p-4 text-right text-text-primary">
                    {formatNumber(row.clicks)}
                  </td>
                  <td className="p-4 text-right text-text-primary">
                    {row.ctr.toFixed(2)}%
                  </td>
                  <td className="p-4 text-right text-text-primary">
                    {row.clickDeliveryPct.toFixed(2)}%
                  </td>
                </tr>
              ))}

              {/* Total Row */}
              <tr className="bg-ageas-purple-deep text-white font-medium">
                <td className="p-4">Total</td>
                <td className="p-4 text-right">{formatNumber(paidMedia.total.impressions)}</td>
                <td className="p-4 text-right">{paidMedia.total.impressionDeliveryPct.toFixed(2)}%</td>
                <td className="p-4 text-right">{formatNumber(paidMedia.total.reach)}</td>
                <td className="p-4 text-right">—</td>
                <td className="p-4 text-right">{formatNumber(paidMedia.total.clicks)}</td>
                <td className="p-4 text-right">{paidMedia.total.ctr.toFixed(2)}%</td>
                <td className="p-4 text-right">{paidMedia.total.clickDeliveryPct.toFixed(2)}%</td>
              </tr>
            </tbody>
          </table>
        </motion.div>

        {/* KPI Summary Tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiTile
            label="Total Impressions"
            value={paidMedia.total.impressions}
            format="compact"
          />
          <KpiTile
            label="Total Reach"
            value={paidMedia.total.reach}
            format="compact"
          />
          <KpiTile
            label="Total Clicks"
            value={paidMedia.total.clicks}
            format="compact"
          />
          <div className="bg-surface rounded-2xl p-6 border border-border-subtle">
            <p className="text-small text-text-secondary uppercase tracking-wider mb-2">
              Average CTR
            </p>
            <p className="text-3xl font-semibold text-text-primary">
              {paidMedia.total.ctr.toFixed(2)}%
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
