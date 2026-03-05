import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ActivityGrid } from '../../components/activity/ActivityGrid';
import type { ActivityDay } from '../../types';
import { eachDayOfInterval, subDays } from 'date-fns';
import { formatDateKey } from '../../services/posts/posts.service';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

const buildActivityDays = (
  overrides: Record<string, number> = {},
): ActivityDay[] => {
  const end = new Date('2025-06-15');
  const start = subDays(end, 30);
  return eachDayOfInterval({ start, end }).map((date) => {
    const key = formatDateKey(date);
    return { date, dateKey: key, count: overrides[key] ?? 0 };
  });
};

describe('ActivityGrid', () => {
  it('renders without crashing with empty data', () => {
    render(
      <MemoryRouter>
        <ActivityGrid activityDays={[]} />
      </MemoryRouter>,
    );
    // No crash, nothing rendered
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('renders loading skeleton when loading=true', () => {
    const { container } = render(
      <MemoryRouter>
        <ActivityGrid activityDays={[]} loading />
      </MemoryRouter>,
    );
    expect(container.querySelector('.animate-pulse')).toBeTruthy();
  });

  it('renders cells for each day', () => {
    const days = buildActivityDays();
    render(
      <MemoryRouter>
        <ActivityGrid activityDays={days} />
      </MemoryRouter>,
    );
    // Legend should be present
    expect(screen.getByText('Less')).toBeInTheDocument();
    expect(screen.getByText('More')).toBeInTheDocument();
  });

  it('navigates when clicking a day with posts', () => {
    const days = buildActivityDays({ '2025-06-10': 3 });
    render(
      <MemoryRouter>
        <ActivityGrid activityDays={days} />
      </MemoryRouter>,
    );
    const cell = screen.getByLabelText('3 posts on Jun 10, 2025');
    fireEvent.click(cell);
    expect(mockNavigate).toHaveBeenCalledWith('/?date=2025-06-10');
  });

  it('shows tooltip on hover', () => {
    const days = buildActivityDays({ '2025-06-10': 2 });
    render(
      <MemoryRouter>
        <ActivityGrid activityDays={days} />
      </MemoryRouter>,
    );
    const cell = screen.getByLabelText('2 posts on Jun 10, 2025');
    fireEvent.mouseEnter(cell);
    expect(screen.getByText('2 posts on Jun 10, 2025')).toBeInTheDocument();
    fireEvent.mouseLeave(cell);
  });
});
