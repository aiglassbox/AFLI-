'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, AlertCircle, Circle } from 'lucide-react';
import { MonthReport, CalendarEntry } from '@/lib/types';

interface CalendarProps {
  data: MonthReport;
}

type ViewMode = 'planned' | 'deployed' | 'variance';

// Simple colored circles for platforms since lucide doesn't have brand icons
const PlatformIcon = ({ platform, size = 12 }: { platform: string; size?: number }) => {
  const colors: Record<string, string> = {
    facebook: '#1877F2',
    instagram: '#E4405F',
    linkedin: '#0A66C2',
  };
  return (
    <span
      className="inline-block rounded-full"
      style={{ width: size, height: size, backgroundColor: colors[platform] || '#888' }}
      title={platform}
    />
  );
};

export function Calendar({ data }: CalendarProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('planned');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const { year, month } = data.meta;
  const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
  const firstDay = new Date(year, monthIndex, 1);
  const lastDay = new Date(year, monthIndex + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = (firstDay.getDay() + 6) % 7; // Monday = 0

  const categoryMap = useMemo(() => {
    const map: Record<string, { label: string; color: string }> = {};
    data.calendar.categories.forEach((cat) => {
      map[cat.id] = { label: cat.label, color: cat.color };
    });
    return map;
  }, [data.calendar.categories]);

  const entriesByDate = useMemo(() => {
    const map: Record<string, { planned?: CalendarEntry; deployed?: CalendarEntry }> = {};

    data.calendar.planned.forEach((entry) => {
      const dateKey = entry.date;
      if (!map[dateKey]) map[dateKey] = {};
      map[dateKey].planned = entry;
    });

    data.calendar.deployed.forEach((entry) => {
      const dateKey = entry.date;
      if (!map[dateKey]) map[dateKey] = {};
      map[dateKey].deployed = entry;
    });

    return map;
  }, [data.calendar.planned, data.calendar.deployed]);

  const getEntriesForDate = (day: number) => {
    const dateStr = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return entriesByDate[dateStr];
  };

  const renderCell = (day: number) => {
    const entries = getEntriesForDate(day);
    if (!entries) {
      return (
        <div className="min-h-[100px] p-2 border border-border-subtle rounded-lg bg-surface">
          <span className="text-sm text-text-secondary">{day}</span>
        </div>
      );
    }

    const entry = viewMode === 'deployed' ? entries.deployed : entries.planned;
    const category = entry ? categoryMap[entry.categoryId] : null;

    const isFiltered = activeCategory && entry?.categoryId !== activeCategory;

    if (viewMode === 'variance') {
      const planned = entries.planned;
      const deployed = entries.deployed;
      const isDeployedAsPlanned = planned && deployed;
      const isPlannedNotDeployed = planned && !deployed;
      const isDeployedNotPlanned = !planned && deployed;

      const variantEntry = planned || deployed;
      const variantCategory = variantEntry ? categoryMap[variantEntry.categoryId] : null;

      return (
        <div
          className={`
            min-h-[100px] p-2 rounded-lg border transition-all
            ${isPlannedNotDeployed ? 'border-dashed border-ageas-orange' : 'border-border-subtle'}
            ${isFiltered ? 'opacity-30' : ''}
          `}
          style={{
            backgroundColor: variantCategory
              ? `${variantCategory.color}25`
              : 'var(--surface)',
          }}
        >
          <div className="flex items-center justify-between mb-1">
            <span
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium text-white"
              style={{ backgroundColor: variantCategory?.color || '#ccc' }}
            >
              {day}
            </span>
            {isDeployedAsPlanned && <Check size={14} className="text-green-500" />}
            {isDeployedNotPlanned && <AlertCircle size={14} className="text-ageas-orange" />}
          </div>
          {variantEntry && (
            <p className="text-xs text-text-primary line-clamp-2 mt-1">
              {variantEntry.title}
            </p>
          )}
        </div>
      );
    }

    if (!entry) {
      return (
        <div className="min-h-[100px] p-2 border border-border-subtle rounded-lg bg-surface">
          <span className="text-sm text-text-secondary">{day}</span>
        </div>
      );
    }

    return (
      <div
        className={`
          min-h-[100px] p-2 rounded-lg border border-border-subtle transition-all cursor-pointer
          hover:shadow-md hover:border-ageas-purple-soft
          ${isFiltered ? 'opacity-30' : ''}
        `}
        style={{
          backgroundColor: category ? `${category.color}25` : 'var(--surface)',
        }}
      >
        <div className="flex items-center justify-between mb-1">
          <span
            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium text-white"
            style={{ backgroundColor: category?.color || '#ccc' }}
          >
            {day}
          </span>
          <div className="flex gap-1">
            {entry.platforms.map((platform) => (
              <PlatformIcon key={platform} platform={platform} size={12} />
            ))}
          </div>
        </div>
        <p className="text-xs text-text-primary line-clamp-2 mt-1">{entry.title}</p>
      </div>
    );
  };

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <section className="py-16 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left: Category legend */}
          <div className="lg:w-48 flex-shrink-0">
            <h3 className="text-subsection text-text-secondary mb-4">Categories</h3>
            <div className="flex flex-wrap lg:flex-col gap-2">
              {data.calendar.categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() =>
                    setActiveCategory(activeCategory === cat.id ? null : cat.id)
                  }
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all
                    ${activeCategory === cat.id ? 'bg-ageas-purple-soft/20' : 'hover:bg-border-subtle/50'}
                  `}
                >
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-text-primary">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Calendar */}
          <div className="flex-1">
            {/* View mode toggle */}
            <div className="flex gap-2 mb-6">
              {(['planned', 'deployed', 'variance'] as ViewMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-all
                    ${viewMode === mode
                      ? 'bg-ageas-purple text-white'
                      : 'bg-surface border border-border-subtle text-text-primary hover:bg-ageas-purple-soft/10'
                    }
                  `}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>

            {/* Calendar grid - Desktop */}
            <div className="hidden md:block">
              <div className="grid grid-cols-7 gap-2 mb-2">
                {days.map((day) => (
                  <div
                    key={day}
                    className="text-center text-xs text-text-secondary font-medium py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-7 gap-2"
              >
                {/* Empty cells before first day */}
                {Array.from({ length: startDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="min-h-[100px]" />
                ))}
                {/* Day cells */}
                {Array.from({ length: daysInMonth }).map((_, i) => (
                  <motion.div
                    key={i + 1}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02 }}
                  >
                    {renderCell(i + 1)}
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Calendar list - Mobile */}
            <div className="md:hidden space-y-3">
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const entries = getEntriesForDate(i + 1);
                if (!entries) return null;
                const entry = viewMode === 'deployed' ? entries.deployed : entries.planned;
                if (!entry) return null;
                const category = categoryMap[entry.categoryId];

                return (
                  <div
                    key={i + 1}
                    className="p-4 rounded-xl border border-border-subtle bg-surface"
                    style={{ borderLeftColor: category?.color, borderLeftWidth: 4 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-primary">
                        {month} {i + 1}
                      </span>
                      <div className="flex gap-1">
                        {entry.platforms.map((platform) => (
                          <PlatformIcon key={platform} platform={platform} size={14} />
                        ))}
                      </div>
                    </div>
                    <p className="text-text-primary">{entry.title}</p>
                    <span className="text-xs text-text-secondary mt-1 inline-block">
                      {category?.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
