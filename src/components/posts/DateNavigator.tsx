import { useState } from 'react';
import type { DateFilter, DateFilterType } from '../../types';
import { getYearRange, getMonthOptions, getDaysInMonth } from '../../utils/date.utils';

interface DateNavigatorProps {
  filter: DateFilter;
  onChange: (filter: DateFilter) => void;
}

export const DateNavigator = ({ filter, onChange }: DateNavigatorProps) => {
  const [expanded, setExpanded] = useState(false);
  const years = getYearRange();
  const months = getMonthOptions();
  const currentMonth = new Date().getMonth();

  const handleTypeChange = (type: DateFilterType) => {
    const now = new Date();
    if (type === 'all') {
      onChange({ type: 'all', year: now.getFullYear() });
    } else if (type === 'year') {
      onChange({ type: 'year', year: filter.year });
    } else if (type === 'month') {
      onChange({
        type: 'month',
        year: filter.year,
        month: filter.month ?? now.getMonth(),
      });
    } else {
      onChange({
        type: 'day',
        year: filter.year,
        month: filter.month ?? now.getMonth(),
        day: filter.day ?? now.getDate(),
      });
    }
  };

  const daysInMonth = getDaysInMonth(filter.year, filter.month ?? currentMonth);

  const filterLabel = () => {
    if (filter.type === 'all') return 'All posts';
    if (filter.type === 'year') return `${filter.year}`;
    if (filter.type === 'month') {
      const m = months.find((mo) => mo.value === filter.month);
      return `${m?.label} ${filter.year}`;
    }
    const m = months.find((mo) => mo.value === filter.month);
    return `${m?.label} ${filter.day}, ${filter.year}`;
  };

  return (
    <div className="relative">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-bg-elevated border border-border-default hover:border-accent-500/50 text-sm text-text-secondary hover:text-text-primary transition-all cursor-pointer"
      >
        <svg className="w-4 h-4 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
        </svg>
        <span>{filterLabel()}</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {expanded && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-bg-elevated border border-border-default rounded-2xl shadow-card p-4 z-50 animate-scale-in">
          {/* Filter type selector */}
          <div className="flex rounded-xl overflow-hidden border border-border-subtle mb-4">
            {(['all', 'year', 'month', 'day'] as DateFilterType[]).map((type) => (
              <button
                key={type}
                onClick={() => handleTypeChange(type)}
                className={`flex-1 py-1.5 text-xs font-medium capitalize transition-all cursor-pointer
                  ${filter.type === type
                    ? 'bg-accent-500 text-white'
                    : 'text-text-muted hover:text-text-primary hover:bg-bg-card'
                  }`}
              >
                {type}
              </button>
            ))}
          </div>

          {filter.type !== 'all' && (
            <div className="space-y-3">
              {/* Year */}
              <div>
                <label className="block text-xs text-text-muted mb-1.5">Year</label>
                <div className="flex flex-wrap gap-1.5">
                  {years.map((y) => (
                    <button
                      key={y}
                      onClick={() => onChange({ ...filter, year: y })}
                      className={`px-3 py-1 rounded-lg text-sm transition-all cursor-pointer
                        ${filter.year === y
                          ? 'bg-accent-500 text-white'
                          : 'bg-bg-card border border-border-subtle text-text-secondary hover:border-accent-500/40'
                        }`}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>

              {/* Month */}
              {(filter.type === 'month' || filter.type === 'day') && (
                <div>
                  <label className="block text-xs text-text-muted mb-1.5">Month</label>
                  <div className="grid grid-cols-4 gap-1">
                    {months.map((m) => (
                      <button
                        key={m.value}
                        onClick={() => onChange({ ...filter, month: m.value })}
                        className={`py-1 rounded-lg text-xs transition-all cursor-pointer
                          ${filter.month === m.value
                            ? 'bg-accent-500 text-white'
                            : 'bg-bg-card border border-border-subtle text-text-secondary hover:border-accent-500/40'
                          }`}
                      >
                        {m.label.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Day */}
              {filter.type === 'day' && (
                <div>
                  <label className="block text-xs text-text-muted mb-1.5">Day</label>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                      (d) => (
                        <button
                          key={d}
                          onClick={() => onChange({ ...filter, day: d })}
                          className={`py-1 rounded-lg text-xs transition-all cursor-pointer
                            ${filter.day === d
                              ? 'bg-accent-500 text-white'
                              : 'bg-bg-card border border-border-subtle text-text-secondary hover:border-accent-500/40'
                            }`}
                        >
                          {d}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => {
              setExpanded(false);
            }}
            className="mt-4 w-full py-2 text-sm text-center text-accent-400 hover:text-accent-300 cursor-pointer"
          >
            Apply filter
          </button>
        </div>
      )}
    </div>
  );
};
