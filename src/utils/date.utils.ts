import {
  format,
  formatDistanceToNow,
  isToday,
  isYesterday,
  parseISO,
} from 'date-fns';

export const formatPostDate = (date: Date): string => {
  if (isToday(date)) return `Today at ${format(date, 'h:mm a')}`;
  if (isYesterday(date)) return `Yesterday at ${format(date, 'h:mm a')}`;
  return format(date, 'MMM d, yyyy · h:mm a');
};

export const formatRelativeDate = (date: Date): string =>
  formatDistanceToNow(date, { addSuffix: true });

export const formatMonthYear = (date: Date): string =>
  format(date, 'MMMM yyyy');

export const formatShortDate = (date: Date): string =>
  format(date, 'MMM d, yyyy');

export const formatDateKey = (date: Date): string =>
  format(date, 'yyyy-MM-dd');

export const parseDateKey = (key: string): Date => parseISO(key);

export const getYearRange = (): number[] => {
  const currentYear = new Date().getFullYear();
  return Array.from({ length: 5 }, (_, i) => currentYear - i);
};

export const getMonthOptions = (): { value: number; label: string }[] =>
  Array.from({ length: 12 }, (_, i) => ({
    value: i,
    label: format(new Date(2000, i, 1), 'MMMM'),
  }));

export const getDaysInMonth = (year: number, month: number): number =>
  new Date(year, month + 1, 0).getDate();

export const formatActivityTooltip = (date: Date, count: number): string => {
  const dateStr = format(date, 'MMM d, yyyy');
  if (count === 0) return `No posts on ${dateStr}`;
  return `${count} post${count > 1 ? 's' : ''} on ${dateStr}`;
};
