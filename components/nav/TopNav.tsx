'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Printer, Archive } from 'lucide-react';
import { MonthSwitcher } from './MonthSwitcher';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { MonthReport } from '@/lib/types';

interface TopNavProps {
  currentMonth: MonthReport;
  allMonths: MonthReport[];
}

export function TopNav({ currentMonth, allMonths }: TopNavProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-bg/80 border-b border-border-subtle no-print">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left: Co-brand lockup */}
        <div className="flex items-center gap-3">
          <Image
            src="/glassbox-logo.png"
            alt="Glassbox"
            width={100}
            height={28}
            className="h-7 w-auto object-contain"
          />
          <span className="text-text-secondary text-lg">×</span>
          <Image
            src="/ageas-logo.png"
            alt="Ageas Federal Life Insurance"
            width={120}
            height={32}
            className="h-8 w-auto object-contain"
          />
        </div>

        {/* Center: Month switcher */}
        <MonthSwitcher currentMonth={currentMonth} allMonths={allMonths} />

        {/* Right: Nav links */}
        <div className="flex items-center gap-4">
          <Link
            href="/archive"
            className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            <Archive size={16} />
            <span className="hidden sm:inline">Archive</span>
          </Link>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            <Printer size={16} />
            <span className="hidden sm:inline">Print</span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
