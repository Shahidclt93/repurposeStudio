import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { useAppStore } from '../../store/appStore';
import { Card, CardHeader } from '../ui/Card';
import { platformLabel, platformColor } from '../../lib/format';

export function PlatformBreakdown() {
  const { user } = useAppStore();
  const { data } = useQuery({
    queryKey: ['stats', user.id],
    queryFn: () => api.get(`/dashboard/stats?userId=${user.id}`),
  });

  const items = data?.byPlatform || [];
  const total = items.reduce((s, p) => s + p.count, 0) || 1;

  return (
    <Card>
      <CardHeader eyebrow="Distribution" title="By platform" />
      <div className="space-y-4">
        {items.length === 0 && (
          <p className="text-sm text-ink-muted">No posts yet. Create your first project to begin.</p>
        )}
        {items.map(({ platform, count }) => {
          const pct = (count / total) * 100;
          return (
            <div key={platform}>
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-xs px-2 py-0.5 border rounded-sm ${platformColor(platform)}`}>
                  {platformLabel(platform)}
                </span>
                <span className="text-xs text-ink-muted tabular-nums">{count}</span>
              </div>
              <div className="h-1.5 bg-paper-dark rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}