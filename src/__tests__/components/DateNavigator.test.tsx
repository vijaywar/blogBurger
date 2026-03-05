import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DateNavigator } from '../../components/posts/DateNavigator';
import type { DateFilter } from '../../types';

const defaultFilter: DateFilter = {
  type: 'all',
  year: 2025,
};

describe('DateNavigator', () => {
  it('renders the current filter label', () => {
    render(<DateNavigator filter={defaultFilter} onChange={vi.fn()} />);
    expect(screen.getByText('All posts')).toBeInTheDocument();
  });

  it('renders year label when filter is year type', () => {
    render(
      <DateNavigator
        filter={{ type: 'year', year: 2024 }}
        onChange={vi.fn()}
      />,
    );
    expect(screen.getByText('2024')).toBeInTheDocument();
  });

  it('opens dropdown on button click', () => {
    render(<DateNavigator filter={defaultFilter} onChange={vi.fn()} />);
    fireEvent.click(screen.getByRole('button'));
    // Should show filter type tabs
    expect(screen.getByText('all')).toBeInTheDocument();
    expect(screen.getByText('year')).toBeInTheDocument();
    expect(screen.getByText('month')).toBeInTheDocument();
    expect(screen.getByText('day')).toBeInTheDocument();
  });

  it('calls onChange with "year" filter when year tab is clicked', () => {
    const onChange = vi.fn();
    render(<DateNavigator filter={defaultFilter} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: /All posts/i }));
    fireEvent.click(screen.getByText('year'));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'year' }),
    );
  });

  it('calls onChange with "all" filter when all tab is clicked', () => {
    const onChange = vi.fn();
    render(
      <DateNavigator
        filter={{ type: 'year', year: 2025 }}
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole('button'));
    fireEvent.click(screen.getByText('all'));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'all' }),
    );
  });

  it('shows year buttons when filter type is year', () => {
    render(
      <DateNavigator
        filter={{ type: 'year', year: 2025 }}
        onChange={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole('button'));
    // Should show year buttons
    expect(screen.getAllByText('2025').length).toBeGreaterThanOrEqual(1);
  });

  it('shows month buttons when filter type is month', () => {
    render(
      <DateNavigator
        filter={{ type: 'month', year: 2025, month: 5 }}
        onChange={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole('button'));
    // Month abbreviations should be visible
    expect(screen.getByText('Jan')).toBeInTheDocument();
    expect(screen.getByText('Dec')).toBeInTheDocument();
  });
});
