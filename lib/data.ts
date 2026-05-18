import { MonthReport } from './types';

import data202604 from '@/data/2026-04.json';
import data202603 from '@/data/2026-03.json';

const reports: Record<string, MonthReport> = {
  '2026-04': data202604 as MonthReport,
  '2026-03': data202603 as MonthReport,
};

const sortedSlugs = Object.keys(reports).sort().reverse();

export function getMonth(slug: string): MonthReport | null {
  return reports[slug] || null;
}

export function getAllMonths(): MonthReport[] {
  return sortedSlugs.map((slug) => reports[slug]);
}

export function getLatestMonth(): MonthReport {
  return reports[sortedSlugs[0]];
}

export function getPreviousMonth(slug: string): MonthReport | null {
  const index = sortedSlugs.indexOf(slug);
  if (index === -1 || index === sortedSlugs.length - 1) {
    return null;
  }
  return reports[sortedSlugs[index + 1]];
}

export function getAllSlugs(): string[] {
  return sortedSlugs;
}
