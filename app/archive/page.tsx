import { Metadata } from 'next';
import Link from 'next/link';
import { getAllMonths } from '@/lib/data';
import { formatNumber, formatLargeNumber } from '@/lib/format';

export const metadata: Metadata = {
  title: 'All Reports | Ageas × Glassbox',
  description: 'Archive of all monthly marketing reports for Ageas Federal Life Insurance',
  robots: 'noindex, nofollow',
};

export default function ArchivePage() {
  const months = getAllMonths();

  if (months.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-2xl font-serif text-ageas-purple-deep mb-4">
            No reports yet
          </h1>
          <p className="text-text-secondary">
            Reports will appear here once they are published.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-24 px-6">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="text-sm text-ageas-purple hover:text-ageas-purple-soft transition-colors mb-4 inline-block"
          >
            ← Back to latest report
          </Link>
          <h1 className="text-section-headline font-serif text-ageas-purple-deep">
            All reports
          </h1>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {months.map((month) => {
            // Calculate total followers
            const totalFollowers = month.socialPerformance.platforms.reduce(
              (sum, p) => sum + p.followers,
              0
            );

            // Get average positive sentiment
            const avgPositiveSentiment =
              month.orm.platformDetail.reduce((sum, p) => {
                const match = p.positiveCommentsRange.match(/(\d+)/);
                return sum + (match ? parseInt(match[1]) : 0);
              }, 0) / month.orm.platformDetail.length;

            return (
              <Link
                key={month.meta.slug}
                href={`/${month.meta.slug}`}
                className="group block"
              >
                <article className="bg-surface rounded-2xl border border-border-subtle overflow-hidden hover:shadow-lg hover:border-ageas-purple-soft transition-all">
                  {/* Header */}
                  <div className="bg-gradient-to-br from-ageas-purple-deep to-ageas-purple p-6">
                    <p className="text-4xl font-serif text-ageas-sky mb-1">
                      {month.meta.month}
                    </p>
                    <p className="text-sm text-ageas-sky-soft">
                      {month.meta.year}
                    </p>
                  </div>

                  {/* KPI Tiles */}
                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center">
                        <p className="text-lg font-semibold text-ageas-purple-deep">
                          {formatLargeNumber(totalFollowers)}
                        </p>
                        <p className="text-xs text-text-secondary">
                          Total Followers
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-semibold text-ageas-purple-deep">
                          {formatLargeNumber(month.socialPerformance.views.value)}
                        </p>
                        <p className="text-xs text-text-secondary">Views</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-semibold text-ageas-purple-deep">
                          {avgPositiveSentiment.toFixed(0)}%
                        </p>
                        <p className="text-xs text-text-secondary">Positive</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-border-subtle">
                      <span className="text-sm text-ageas-purple group-hover:text-ageas-purple-soft transition-colors">
                        View report →
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
