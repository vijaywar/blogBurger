export interface Post {
  id: string;
  userId: string;
  title: string;
  content: string; // HTML from Tiptap
  contentText: string; // plain text for preview/search
  wordCount: number;
  createdAt: Date;
  updatedAt: Date;
  isPublic: boolean; // future: publish to public feed
  tags: string[]; // future: tagging
}

export interface User {
  id: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
}

export interface ActivityDay {
  date: Date;
  count: number;
  dateKey: string; // YYYY-MM-DD
}

export type DateFilterType = 'all' | 'day' | 'month' | 'year';

export interface DateFilter {
  type: DateFilterType;
  year: number;
  month?: number; // 0-11
  day?: number;
}

export type CreatePostInput = Pick<
  Post,
  'title' | 'content' | 'contentText' | 'wordCount' | 'tags'
>;

export type UpdatePostInput = Partial<CreatePostInput>;

export interface PaginatedPosts {
  posts: Post[];
  hasMore: boolean;
  lastDocId: string | null;
}
