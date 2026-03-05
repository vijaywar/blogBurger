import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  Timestamp,
  DocumentSnapshot,
  DocumentData,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import type { Post, CreatePostInput, UpdatePostInput, DateFilter } from '../../types';

export const POSTS_PER_PAGE = 10;

export interface IPostsService {
  createPost(userId: string, input: CreatePostInput): Promise<Post>;
  updatePost(
    userId: string,
    postId: string,
    input: UpdatePostInput,
  ): Promise<void>;
  deletePost(userId: string, postId: string): Promise<void>;
  getPost(userId: string, postId: string): Promise<Post | null>;
  getPosts(
    userId: string,
    filter?: DateFilter,
    afterDocId?: string | null,
  ): Promise<{ posts: Post[]; lastDocId: string | null; hasMore: boolean }>;
  getActivityData(
    userId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<Map<string, number>>;
}

const mapPost = (snap: DocumentSnapshot<DocumentData>): Post => {
  const data = snap.data()!;
  return {
    id: snap.id,
    userId: data.userId,
    title: data.title,
    content: data.content,
    contentText: data.contentText,
    wordCount: data.wordCount ?? 0,
    createdAt: (data.createdAt as Timestamp).toDate(),
    updatedAt: (data.updatedAt as Timestamp).toDate(),
    isPublic: data.isPublic ?? false,
    tags: data.tags ?? [],
  };
};

const getPostsRef = (userId: string) =>
  collection(db, 'users', userId, 'posts');

const getDateRange = (filter: DateFilter): { start: Date; end: Date } => {
  const { type, year, month = 0, day = 1 } = filter;
  if (type === 'year') {
    return {
      start: new Date(year, 0, 1, 0, 0, 0),
      end: new Date(year, 11, 31, 23, 59, 59, 999),
    };
  }
  if (type === 'month') {
    const lastDay = new Date(year, month + 1, 0).getDate();
    return {
      start: new Date(year, month, 1, 0, 0, 0),
      end: new Date(year, month, lastDay, 23, 59, 59, 999),
    };
  }
  return {
    start: new Date(year, month, day, 0, 0, 0),
    end: new Date(year, month, day, 23, 59, 59, 999),
  };
};

export const createPostsService = (): IPostsService => ({
  async createPost(userId, input) {
    const now = Timestamp.now();
    const ref = await addDoc(getPostsRef(userId), {
      ...input,
      userId,
      createdAt: now,
      updatedAt: now,
      isPublic: false,
      tags: input.tags ?? [],
    });
    const snap = await getDoc(ref);
    return mapPost(snap);
  },

  async updatePost(userId, postId, input) {
    const ref = doc(db, 'users', userId, 'posts', postId);
    await updateDoc(ref, { ...input, updatedAt: Timestamp.now() });
  },

  async deletePost(userId, postId) {
    await deleteDoc(doc(db, 'users', userId, 'posts', postId));
  },

  async getPost(userId, postId) {
    const snap = await getDoc(doc(db, 'users', userId, 'posts', postId));
    if (!snap.exists()) return null;
    return mapPost(snap);
  },

  async getPosts(userId, filter, afterDocId) {
    const postsRef = getPostsRef(userId);
    let q = query(postsRef, orderBy('createdAt', 'desc'));

    if (filter && filter.type !== 'all') {
      const { start, end } = getDateRange(filter);
      q = query(
        postsRef,
        where('createdAt', '>=', Timestamp.fromDate(start)),
        where('createdAt', '<=', Timestamp.fromDate(end)),
        orderBy('createdAt', 'desc'),
      );
    }

    if (afterDocId) {
      const pivotSnap = await getDoc(
        doc(db, 'users', userId, 'posts', afterDocId),
      );
      if (pivotSnap.exists()) {
        q = query(q, startAfter(pivotSnap));
      }
    }

    q = query(q, limit(POSTS_PER_PAGE + 1));
    const snap = await getDocs(q);
    const docs = snap.docs;
    const hasMore = docs.length > POSTS_PER_PAGE;
    const posts = docs.slice(0, POSTS_PER_PAGE).map(mapPost);
    const lastDocId =
      posts.length > 0 ? posts[posts.length - 1].id : null;

    return { posts, lastDocId, hasMore };
  },

  async getActivityData(userId, startDate, endDate) {
    const q = query(
      getPostsRef(userId),
      where('createdAt', '>=', Timestamp.fromDate(startDate)),
      where('createdAt', '<=', Timestamp.fromDate(endDate)),
      orderBy('createdAt', 'asc'),
    );
    const snap = await getDocs(q);
    const activityMap = new Map<string, number>();

    snap.docs.forEach((d) => {
      const date = (d.data().createdAt as Timestamp).toDate();
      const key = formatDateKey(date);
      activityMap.set(key, (activityMap.get(key) ?? 0) + 1);
    });

    return activityMap;
  },
});

export const formatDateKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export const postsService = createPostsService();
