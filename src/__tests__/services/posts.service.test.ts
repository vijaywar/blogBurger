import { describe, it, expect, vi, beforeEach } from 'vitest';
import { formatDateKey, POSTS_PER_PAGE } from '../../services/posts/posts.service';

// Mock Firestore
vi.mock('firebase/firestore', () => ({
  collection: vi.fn(),
  doc: vi.fn(),
  addDoc: vi.fn(),
  updateDoc: vi.fn(),
  deleteDoc: vi.fn(),
  getDoc: vi.fn(),
  getDocs: vi.fn(),
  query: vi.fn((...args) => args),
  where: vi.fn(),
  orderBy: vi.fn(),
  limit: vi.fn(),
  startAfter: vi.fn(),
  Timestamp: {
    now: vi.fn(() => ({ toDate: () => new Date('2025-06-15') })),
    fromDate: vi.fn((d: Date) => d),
  },
}));

describe('formatDateKey', () => {
  it('formats a date to YYYY-MM-DD', () => {
    expect(formatDateKey(new Date('2025-06-15'))).toBe('2025-06-15');
  });

  it('zero-pads month and day', () => {
    expect(formatDateKey(new Date('2025-01-03'))).toBe('2025-01-03');
  });
});

describe('POSTS_PER_PAGE', () => {
  it('is 10', () => {
    expect(POSTS_PER_PAGE).toBe(10);
  });
});

describe('createPostsService', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it('exports a factory function', async () => {
    const mod = await import('../../services/posts/posts.service');
    expect(typeof mod.createPostsService).toBe('function');
  });

  it('postsService is a singleton instance', async () => {
    const mod = await import('../../services/posts/posts.service');
    expect(mod.postsService).toBeDefined();
    expect(typeof mod.postsService.createPost).toBe('function');
    expect(typeof mod.postsService.getPosts).toBe('function');
    expect(typeof mod.postsService.deletePost).toBe('function');
    expect(typeof mod.postsService.updatePost).toBe('function');
    expect(typeof mod.postsService.getActivityData).toBe('function');
  });
});
