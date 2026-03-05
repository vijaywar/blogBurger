import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PostCard } from '../../components/posts/PostCard';
import type { Post } from '../../types';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mockPost: Post = {
  id: 'post-123',
  userId: 'user-456',
  title: 'My First Post',
  content: '<p>This is the post content that is long enough for an excerpt.</p>',
  contentText: 'This is the post content that is long enough for an excerpt.',
  wordCount: 12,
  createdAt: new Date('2025-06-15T10:00:00'),
  updatedAt: new Date('2025-06-15T10:00:00'),
  isPublic: false,
  tags: [],
};

const renderCard = (props = {}) =>
  render(
    <MemoryRouter>
      <PostCard post={mockPost} {...props} />
    </MemoryRouter>,
  );

describe('PostCard', () => {
  it('renders post title', () => {
    renderCard();
    expect(screen.getByText('My First Post')).toBeInTheDocument();
  });

  it('renders post excerpt', () => {
    renderCard();
    expect(screen.getByText(/This is the post content/)).toBeInTheDocument();
  });

  it('navigates to post on click', () => {
    renderCard();
    fireEvent.click(screen.getByRole('button', { name: /Open post/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/post/post-123');
  });

  it('navigates to post on Enter key', () => {
    renderCard();
    fireEvent.keyDown(screen.getByRole('button', { name: /Open post/i }), {
      key: 'Enter',
    });
    expect(mockNavigate).toHaveBeenCalledWith('/post/post-123');
  });

  it('shows delete button on hover (rendered but hidden)', () => {
    const onDelete = vi.fn();
    renderCard({ onDelete });
    const deleteBtn = screen.getByTitle('Delete post');
    expect(deleteBtn).toBeInTheDocument();
  });

  it('calls onDelete with post id when confirmed', () => {
    const onDelete = vi.fn();
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    renderCard({ onDelete });
    fireEvent.click(screen.getByTitle('Delete post'));
    expect(onDelete).toHaveBeenCalledWith('post-123');
  });

  it('does not call onDelete if confirm is cancelled', () => {
    const onDelete = vi.fn();
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    renderCard({ onDelete });
    fireEvent.click(screen.getByTitle('Delete post'));
    expect(onDelete).not.toHaveBeenCalled();
  });

  it('shows "Untitled" when title is empty', () => {
    render(
      <MemoryRouter>
        <PostCard post={{ ...mockPost, title: '' }} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Untitled')).toBeInTheDocument();
  });

  it('displays word count', () => {
    renderCard();
    expect(screen.getByText('12 words')).toBeInTheDocument();
  });
});
