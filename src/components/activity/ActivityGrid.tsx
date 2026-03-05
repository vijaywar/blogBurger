import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ActivityDay } from '../../types';
import { getDay } from 'date-fns';
import { formatActivityTooltip } from '../../utils/date.utils';

interface ActivityGridProps {
  activityDays: ActivityDay[];
  loading?: boolean;
}

const INTENSITY_CLASSES = [
  'bg-activity-empty',
  'bg-activity-low',
  'bg-activity-medium',
  'bg-activity-high',
  'bg-activity-max',
];

const getIntensity = (count: number): number => {
  if (count === 0) return 0;
  if (count === 1) return 1;
  if (count === 2) return 2;
  if (count <= 4) return 3;
  return 4;
};

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', ''];

interface TooltipState {
  text: string;
  x: number;
  y: number;
}

export const ActivityGrid = ({ activityDays, loading }: ActivityGridProps) => {
  const navigate = useNavigate();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  // Build weeks: array of 7-day columns
  const { weeks, monthPositions } = useMemo(() => {
    if (!activityDays.length) return { weeks: [], monthPositions: [] };

    // Pad to start of week (Monday)
    const firstDay = activityDays[0].date;

    const builtWeeks: (ActivityDay | null)[][] = [];
    let currentWeek: (ActivityDay | null)[] = [];

    // Fill leading nulls
    const leadingDays = getDay(firstDay) === 0 ? 6 : getDay(firstDay) - 1;
    for (let i = 0; i < leadingDays; i++) currentWeek.push(null);

    for (const day of activityDays) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        builtWeeks.push(currentWeek);
        currentWeek = [];
      }
    }
    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      builtWeeks.push(currentWeek);
    }

    // Month label positions
    const positions: { label: string; col: number }[] = [];
    builtWeeks.forEach((week, col) => {
      const day = week.find((d) => d !== null);
      if (day && day.date.getDate() <= 7) {
        positions.push({ label: MONTH_LABELS[day.date.getMonth()], col });
      }
    });

    return { weeks: builtWeeks, monthPositions: positions };
  }, [activityDays]);

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-32 bg-bg-elevated rounded-xl" />
      </div>
    );
  }

  if (!activityDays.length) return null;

  const handleCellClick = (day: ActivityDay) => {
    if (day.count === 0) return;
    navigate(`/?date=${day.dateKey}`);
  };

  return (
    <div className="relative overflow-x-auto pb-2">
      {/* Month labels */}
      <div className="flex mb-1 pl-8" style={{ gap: '3px' }}>
        {weeks.map((_, col) => {
          const monthPos = monthPositions.find((m) => m.col === col);
          return (
            <div
              key={col}
              className="w-3 text-xs text-text-muted flex-shrink-0"
              style={{ fontSize: '10px' }}
            >
              {monthPos?.label ?? ''}
            </div>
          );
        })}
      </div>

      <div className="flex gap-1">
        {/* Day labels */}
        <div className="flex flex-col" style={{ gap: '3px', paddingTop: '1px' }}>
          {DAY_LABELS.map((label, i) => (
            <div
              key={i}
              className="h-3 flex items-center text-text-muted"
              style={{ fontSize: '9px', width: '24px' }}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="flex" style={{ gap: '3px' }}>
          {weeks.map((week, weekIdx) => (
            <div key={weekIdx} className="flex flex-col" style={{ gap: '3px' }}>
              {week.map((day, dayIdx) => {
                if (!day) {
                  return <div key={dayIdx} className="w-3 h-3 rounded-sm bg-transparent" />;
                }
                const intensity = getIntensity(day.count);
                return (
                  <div
                    key={dayIdx}
                    className={`w-3 h-3 rounded-sm transition-all duration-150 flex-shrink-0
                      ${INTENSITY_CLASSES[intensity]}
                      ${day.count > 0 ? 'cursor-pointer hover:ring-1 hover:ring-accent-400 hover:ring-offset-1 hover:ring-offset-bg-primary hover:scale-125' : ''}`}
                    onClick={() => day.count > 0 && handleCellClick(day)}
                    onMouseEnter={(e) => {
                      const rect = (e.target as HTMLElement).getBoundingClientRect();
                      setTooltip({
                        text: formatActivityTooltip(day.date, day.count),
                        x: rect.left + rect.width / 2,
                        y: rect.top - 8,
                      });
                    }}
                    onMouseLeave={() => setTooltip(null)}
                    role={day.count > 0 ? 'button' : undefined}
                    aria-label={formatActivityTooltip(day.date, day.count)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-3 justify-end">
        <span className="text-xs text-text-muted">Less</span>
        {INTENSITY_CLASSES.map((cls, i) => (
          <div key={i} className={`w-3 h-3 rounded-sm ${cls}`} />
        ))}
        <span className="text-xs text-text-muted">More</span>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 px-2.5 py-1.5 bg-bg-elevated border border-border-default rounded-lg text-xs text-text-primary shadow-card pointer-events-none whitespace-nowrap"
          style={{ left: tooltip.x, top: tooltip.y, transform: 'translate(-50%, -100%)' }}
        >
          {tooltip.text}
        </div>
      )}
    </div>
  );
};
