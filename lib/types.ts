export type MonthSlug = `${number}-${string}`;

export type Platform = 'Facebook' | 'Instagram' | 'LinkedIn' | 'YouTube';
export type BenchmarkTier = 'leader' | 'strong' | 'mid' | 'weak' | 'lagging';

export interface MonthReport {
  meta: {
    slug: MonthSlug;
    month: string;
    year: number;
    fullTitle: string;
    publishedAt: string;
    coverTagline: string;
  };

  socialPerformance: {
    platforms: Array<{
      platform: Platform;
      followers: number;
      netChange: number;
    }>;
    reach?: { value: number; label: string };
    views: { value: number; label: string };
    metroSplit: Array<{ city: string; sharePct: number }>;
    commentary: {
      youtube: string;
      fbIgLinkedIn: string;
      headline: string;
    };
  };

  calendar: {
    categories: Array<{ id: string; label: string; color: string }>;
    planned: Array<CalendarEntry>;
    deployed: Array<CalendarEntry>;
  };

  internalComms: Array<{
    title: string;
    subtitle?: string;
    description?: string;
  }>;

  competitorBenchmark: {
    facebook: Array<CompetitorRowFacebook>;
    instagram: Array<CompetitorRowInstagram>;
    linkedinYoutube: Array<CompetitorRowLinkedInYouTube>;
  };

  competitorHighlights: Array<{
    tier: 'Leaders Defining the Category' | 'Leaders in Consumer Minds' | 'Our Playground of Four' | 'Category Players to Consider';
    tierColor: string;
    items: Array<{
      brand: string;
      hashtag: string;
      likes?: number;
      comments?: number;
      views?: number;
      description?: string;
    }>;
    summary: string;
  }>;

  paidMedia?: {
    title: string;
    subtitle: string;
    rows: Array<{
      publisher: string;
      impressions: number;
      impressionDeliveryPct: number;
      reach: number;
      frequency: number;
      clicks: number;
      ctr: number;
      clickDeliveryPct: number;
    }>;
    total: {
      impressions: number;
      impressionDeliveryPct: number;
      reach: number;
      clicks: number;
      ctr: number;
      clickDeliveryPct: number;
    };
  };

  adMessagingTrends: {
    intro: string;
    campaigns: Array<{
      brand: string;
      campaignName: string;
      tagline: string;
      summary: string;
    }>;
  };

  orm: {
    headlineMonth: string;
    intro: string;
    platformShare: Array<{ platform: string; sharePct: number }>;
    platformDetail: Array<{
      platform: Platform;
      keyEnquiries: string;
      negativeCommentsRange: string;
      positiveCommentsRange: string;
    }>;
    summary: string;
    bullets: string[];
  };

  marketMoves: Array<{
    title: string;
    label: string;
    whatHappened: string;
    whyItMatters: string;
    keyTakeaway: string;
    sourceUrl?: string;
  }>;

  mediaEngagement: Array<{
    brand: string;
    campaignName: string;
    significance: string;
  }>;

  upcomingPriorities: {
    windowLabel: string;
    leftMonth: string;
    rightMonth: string;
    rows: Array<{
      lane: 'HERO' | 'HUB' | 'HYGIENE';
      leftItems: string[];
      rightItems: string[];
    }>;
  };
}

export interface CalendarEntry {
  date: string;
  categoryId: string;
  title: string;
  platforms: Array<'facebook' | 'instagram' | 'linkedin'>;
  thumbnailColor?: string;
}

export interface CompetitorRowFacebook {
  name: string;
  followers: number;
  pageLikes?: number;
  pageLikesChange?: number;
  contentCount: number;
  tier: BenchmarkTier;
}

export interface CompetitorRowInstagram {
  name: string;
  followers: number;
  followerChange?: number;
  contentCount: number;
  tier: BenchmarkTier;
}

export interface CompetitorRowLinkedInYouTube {
  name: string;
  linkedinSubs: number;
  youtubeSubs: number;
  tier: BenchmarkTier;
}
