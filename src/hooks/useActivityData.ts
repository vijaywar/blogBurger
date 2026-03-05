import { useState, useCallback } from 'react';
import { postsService, formatDateKey } from '../services/posts/posts.service';
import type { ActivityDay } from '../types';
import {
  eachDayOfInterval,
  subYears,
  startOfDay,
  endOfDay,
} from 'date-fns';

interface UseActivityDataReturn {
  activityDays: ActivityDay[];
  loading: boolean;
  fetchActivity: (endDate?: Date) => Promise<void>;
  totalPosts: number;
  maxCount: number;
}

export const useActivityData = (
  userId: string | null,
): UseActivityDataReturn => {
  const [activityDays, setActivityDays] = useState<ActivityDay[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchActivity = useCallback(
    async (endDate: Date = new Date()) => {
      if (!userId) return;
      setLoading(true);
      try {
        const startDate = subYears(startOfDay(endDate), 1);
        const activityMap = await postsService.getActivityData(
          userId,
          startDate,
          endOfDay(endDate),
        );

        const days = eachDayOfInterval({ start: startDate, end: endDate }).map(
          (date) => {
            const key = formatDateKey(date);
            return {
              date,
              dateKey: key,
              count: activityMap.get(key) ?? 0,
            };
          },
        );

        setActivityDays(days);
      } finally {
        setLoading(false);
      }
    },
    [userId],
  );

  const totalPosts = activityDays.reduce((sum, d) => sum + d.count, 0);
  const maxCount = Math.max(...activityDays.map((d) => d.count), 1);

  return { activityDays, loading, fetchActivity, totalPosts, maxCount };
};
