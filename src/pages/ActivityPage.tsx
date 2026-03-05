import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../contexts/AuthContext';
import { useActivityData } from '../hooks/useActivityData';
import { ActivityGrid } from '../components/activity/ActivityGrid';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { format } from 'date-fns';

const ActivityPage = () => {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const { activityDays, loading, fetchActivity, totalPosts, maxCount } =
    useActivityData(user?.id ?? null);

  useEffect(() => {
    if (user) fetchActivity();
  }, [user, fetchActivity]);

  const activeDays = activityDays.filter((d) => d.count > 0).length;
  const currentStreak = (() => {
    let streak = 0;
    const today = format(new Date(), 'yyyy-MM-dd');
    const sortedDays = [...activityDays].reverse();
    for (const day of sortedDays) {
      if (day.count > 0) streak++;
      else if (day.dateKey !== today) break;
    }
    return streak;
  })();

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-1">Writing Activity</h1>
        <p className="text-text-muted text-sm">Your writing history over the past year</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Posts', value: totalPosts },
          { label: 'Active Days', value: activeDays },
          { label: 'Current Streak', value: `${currentStreak}d` },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="bg-bg-card border border-border-subtle rounded-2xl p-5 text-center shadow-card"
          >
            <p className="text-3xl font-bold text-accent-400">{value}</p>
            <p className="text-xs text-text-muted mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Heatmap */}
      <div className="bg-bg-card border border-border-subtle rounded-2xl p-6 shadow-card mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-text-primary">
            {totalPosts} posts in the last year
          </h2>
          {maxCount > 0 && (
            <span className="text-xs text-text-muted">
              Peak: {maxCount} post{maxCount > 1 ? 's' : ''} in a day
            </span>
          )}
        </div>
        {loading ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : (
          <ActivityGrid activityDays={activityDays} />
        )}
      </div>

      {/* Most active days */}
      {!loading && activeDays > 0 && (
        <div className="bg-bg-card border border-border-subtle rounded-2xl p-6 shadow-card">
          <h2 className="text-sm font-semibold text-text-primary mb-4">Most active days</h2>
          <div className="space-y-2">
            {[...activityDays]
              .filter((d) => d.count > 0)
              .sort((a, b) => b.count - a.count)
              .slice(0, 5)
              .map((day) => (
                <div
                  key={day.dateKey}
                  onClick={() => navigate(`/?date=${day.dateKey}`)}
                  className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-bg-elevated cursor-pointer transition-colors group"
                >
                  <span className="text-sm text-text-secondary group-hover:text-text-primary">
                    {format(day.date, 'MMMM d, yyyy')}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: Math.min(day.count, 8) }).map((_, i) => (
                        <div
                          key={i}
                          className="w-1.5 h-4 rounded-full bg-accent-500/60"
                          style={{ opacity: 0.4 + (i / 8) * 0.6 }}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-accent-400 font-medium w-16 text-right">
                      {day.count} post{day.count > 1 ? 's' : ''}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityPage;
