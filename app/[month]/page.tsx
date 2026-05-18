import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMonth, getAllMonths, getPreviousMonth } from '@/lib/data';
import { TopNav } from '@/components/nav/TopNav';
import { MiniToc } from '@/components/nav/MiniToc';
import { Hero } from '@/components/sections/Hero';
import { MoMSnapshot } from '@/components/sections/MoMSnapshot';
import { ChapterHeader } from '@/components/sections/ChapterHeader';
import { Calendar } from '@/components/sections/Calendar';
import { InternalComms } from '@/components/sections/InternalComms';
import { SocialPerformance } from '@/components/sections/SocialPerformance';
import { CompetitorBenchmark } from '@/components/sections/CompetitorBenchmark';
import { CompetitorHighlights } from '@/components/sections/CompetitorHighlights';
import { PaidMedia } from '@/components/sections/PaidMedia';
import { AdMessagingTrends } from '@/components/sections/AdMessagingTrends';
import { Orm } from '@/components/sections/Orm';
import { MarketMoves } from '@/components/sections/MarketMoves';
import { MediaEngagement } from '@/components/sections/MediaEngagement';
import { UpcomingPriorities } from '@/components/sections/UpcomingPriorities';
import { ClosingCta } from '@/components/sections/ClosingCta';

interface PageProps {
  params: Promise<{ month: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { month: slug } = await params;
  const data = getMonth(slug);

  if (!data) {
    return {
      title: 'Not Found',
    };
  }

  return {
    title: `Promises in Action — ${data.meta.month} ${data.meta.year} | Ageas × Glassbox`,
    description: `Monthly marketing report for Ageas Federal Life Insurance - ${data.meta.month} ${data.meta.year}`,
    robots: 'noindex, nofollow',
  };
}

export async function generateStaticParams() {
  const months = getAllMonths();
  return months.map((month) => ({
    month: month.meta.slug,
  }));
}

export default async function MonthPage({ params }: PageProps) {
  const { month: slug } = await params;
  const data = getMonth(slug);

  if (!data) {
    notFound();
  }

  const allMonths = getAllMonths();
  const previousMonth = getPreviousMonth(slug);

  return (
    <>
      <TopNav currentMonth={data} allMonths={allMonths} />
      <MiniToc />

      <main className="pt-16">
        {/* Hero */}
        <Hero data={data} />

        {/* MoM Snapshot */}
        <MoMSnapshot current={data} previous={previousMonth} />

        {/* Chapter 1: Deliverables */}
        <ChapterHeader
          id="deliverables"
          number="01"
          title={`${data.meta.month} Deliverables`}
          subtitle="Monthly Social Calendar · Internal Comms & More"
        />

        <Calendar data={data} />
        <InternalComms data={data} />

        {/* Chapter 2: 360° Media Outcomes */}
        <ChapterHeader
          id="media-outcomes"
          number="02"
          title="360° Media Outcomes"
          subtitle="Social Performance · Social Benchmark · Competitor Highlights · Paid Media · Ad Messaging Trends · ORM"
        />

        <SocialPerformance current={data} previous={previousMonth} />
        <CompetitorBenchmark current={data} previous={previousMonth} />
        <CompetitorHighlights data={data} />
        <PaidMedia data={data} />
        <AdMessagingTrends data={data} />
        <Orm current={data} previous={previousMonth} />

        {/* Chapter 3: Market Moves */}
        <ChapterHeader
          id="market-moves"
          number="03"
          title="Market Moves"
          subtitle="New Entrants · Preparedness · Communication · Values"
        />

        <MarketMoves data={data} />

        {/* Chapter 4: Media Engagement */}
        <ChapterHeader
          id="media-engagement"
          number="04"
          title="Media Engagement"
          subtitle="Interaction · Emotional Connection · Attention · Trends"
        />

        <MediaEngagement data={data} />

        {/* Chapter 5: What's Next */}
        <ChapterHeader
          id="whats-next"
          number="05"
          title="What's Next"
          subtitle={`${data.upcomingPriorities.windowLabel} · Hero · Hub · Hygiene`}
        />

        <UpcomingPriorities data={data} />

        {/* Closing CTA */}
        <ClosingCta data={data} />
      </main>
    </>
  );
}
