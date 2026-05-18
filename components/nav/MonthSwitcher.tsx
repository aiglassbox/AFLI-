'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, Check } from 'lucide-react';
import { MonthReport } from '@/lib/types';

interface MonthSwitcherProps {
  currentMonth: MonthReport;
  allMonths: MonthReport[];
}

export function MonthSwitcher({ currentMonth, allMonths }: MonthSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        setIsOpen(true);
        setFocusedIndex(0);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFocusedIndex((prev) => Math.min(prev + 1, allMonths.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex((prev) => Math.max(prev - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        if (focusedIndex >= 0) {
          const selected = allMonths[focusedIndex];
          router.push(`/${selected.meta.slug}`);
          setIsOpen(false);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        break;
    }
  };

  const handleSelect = (slug: string) => {
    router.push(`/${slug}`);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-ageas-purple-soft/10 transition-colors"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="font-medium text-text-primary">
          {currentMonth.meta.month} {currentMonth.meta.year}
        </span>
        <ChevronDown
          size={16}
          className={`text-text-secondary transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-surface rounded-xl border border-border-subtle shadow-lg py-2"
        >
          {allMonths.map((month, index) => {
            const isSelected = month.meta.slug === currentMonth.meta.slug;
            const isFocused = index === focusedIndex;

            return (
              <button
                key={month.meta.slug}
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(month.meta.slug)}
                className={`
                  w-full px-4 py-2 text-left flex items-center justify-between
                  ${isFocused ? 'bg-ageas-purple-soft/15' : ''}
                  ${isSelected ? 'text-ageas-purple font-medium' : 'text-text-primary'}
                  hover:bg-ageas-purple-soft/10 transition-colors
                `}
              >
                <span>
                  {month.meta.month} {month.meta.year}
                </span>
                {isSelected && <Check size={16} className="text-ageas-purple" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
