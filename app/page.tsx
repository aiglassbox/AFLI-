import { redirect } from 'next/navigation';
import { getLatestMonth } from '@/lib/data';

export default function HomePage() {
  const latest = getLatestMonth();
  redirect(`/${latest.meta.slug}`);
}
