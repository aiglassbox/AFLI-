export interface DeltaResult {
  absolute: number | null;
  percent: number | null;
  direction: 'up' | 'down' | 'flat' | 'na';
}

export function computeDelta(
  current: number,
  previous: number | undefined
): DeltaResult {
  if (previous === undefined) {
    return { absolute: null, percent: null, direction: 'na' };
  }
  const absolute = current - previous;
  const percent = previous === 0 ? null : (absolute / previous) * 100;
  const direction = absolute > 0 ? 'up' : absolute < 0 ? 'down' : 'flat';
  return { absolute, percent, direction };
}

export function formatDeltaAbsolute(delta: DeltaResult): string {
  if (delta.absolute === null) return '—';
  const sign = delta.absolute > 0 ? '+' : '';
  return `${sign}${delta.absolute.toLocaleString()}`;
}

export function formatDeltaPercent(delta: DeltaResult): string {
  if (delta.percent === null) return '—';
  const sign = delta.percent > 0 ? '+' : '';
  return `${sign}${delta.percent.toFixed(1)}%`;
}
