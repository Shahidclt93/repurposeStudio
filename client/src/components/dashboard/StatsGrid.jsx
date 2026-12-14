import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import { useAppStore } from '../../store/appStore';
import { Stat } from '../ui/Stat';

export function StatsGrid() {
  const { user } = useAppStore();
  const { data } = useQuery({
    queryKey: ['stats', user.id],
    queryFn: () => api.get(`/dashboard/stats?userId=${user.id}`),
  });

  const stats = data || { totalProjects: 0, totalPosts: 0, scheduled: 0, published: 0, drafts: 0 };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Stat label="Projects"   value={stats.totalProjects} hint="Long-form pieces in library" />
      <Stat label="Posts"      value={stats.totalPosts}    hint="Across all platforms" />
      <Stat label="Scheduled"  value={stats.scheduled}     hint="Queued for publishing" />
      <Stat label="Published"  value={stats.published}     hint="Live on platforms" />
    </div>
  );
}