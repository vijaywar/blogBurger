import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  formatPostDate,
  formatShortDate,
  formatDateKey,
  parseDateKey,
  getYearRange,
  getMonthOptions,
  getDaysInMonth,
  formatActivityTooltip,
} from '../../utils/date.utils';

describe('formatPostDate', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2025-06-15T12:00:00'));
  });

  it('returns "Today at" for today', () => {
    const date = new Date('2025-06-15T09:30:00');
    expect(formatPostDate(date)).toContain('Today at');
    expect(formatPostDate(date)).toContain('9:30 AM');
  });

  it('returns "Yesterday at" for yesterday', () => {
    const date = new Date('2025-06-14T09:30:00');
    expect(formatPostDate(date)).toContain('Yesterday at');
  });

  it('returns formatted date for older dates', () => {
    const date = new Date('2025-01-10T10:00:00');
    expect(formatPostDate(date)).toBe('Jan 10, 2025 · 10:00 AM');
  });
});

describe('formatShortDate', () => {
  it('formats date correctly', () => {
    expect(formatShortDate(new Date('2025-03-21'))).toBe('Mar 21, 2025');
  });
});

describe('formatDateKey', () => {
  it('formats date as YYYY-MM-DD', () => {
    expect(formatDateKey(new Date('2025-06-05'))).toBe('2025-06-05');
  });

  it('zero-pads month and day', () => {
    expect(formatDateKey(new Date('2025-01-03'))).toBe('2025-01-03');
  });
});

describe('parseDateKey', () => {
  it('parses YYYY-MM-DD string back to Date', () => {
    const date = parseDateKey('2025-06-05');
    expect(date.getFullYear()).toBe(2025);
    expect(date.getMonth()).toBe(5); // June = 5
    expect(date.getDate()).toBe(5);
  });
});

describe('getYearRange', () => {
  it('returns array of 5 descending years starting from current', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2025-01-01'));
    const years = getYearRange();
    expect(years).toHaveLength(5);
    expect(years[0]).toBe(2025);
    expect(years[4]).toBe(2021);
  });
});

describe('getMonthOptions', () => {
  it('returns 12 month options', () => {
    const options = getMonthOptions();
    expect(options).toHaveLength(12);
    expect(options[0]).toEqual({ value: 0, label: 'January' });
    expect(options[11]).toEqual({ value: 11, label: 'December' });
  });
});

describe('getDaysInMonth', () => {
  it('returns 31 for January', () => {
    expect(getDaysInMonth(2025, 0)).toBe(31);
  });

  it('returns 28 for February in non-leap year', () => {
    expect(getDaysInMonth(2025, 1)).toBe(28);
  });

  it('returns 29 for February in leap year', () => {
    expect(getDaysInMonth(2024, 1)).toBe(29);
  });

  it('returns 30 for April', () => {
    expect(getDaysInMonth(2025, 3)).toBe(30);
  });
});

describe('formatActivityTooltip', () => {
  it('returns "No posts" message for 0 count', () => {
    const date = new Date('2025-06-05');
    expect(formatActivityTooltip(date, 0)).toContain('No posts');
  });

  it('returns singular for 1 post', () => {
    const date = new Date('2025-06-05');
    expect(formatActivityTooltip(date, 1)).toBe('1 post on Jun 5, 2025');
  });

  it('returns plural for multiple posts', () => {
    const date = new Date('2025-06-05');
    expect(formatActivityTooltip(date, 3)).toBe('3 posts on Jun 5, 2025');
  });
});
