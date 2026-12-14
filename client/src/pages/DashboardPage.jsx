import { Link } from 'react-router-dom';
import { FileText, Wand2, Calendar } from 'lucide-react';
import { StatsGrid } from '../components/dashboard/StatsGrid';
import { PlatformBreakdown } from '../components/dashboard/PlatformBreakdown';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAppStore } from '../store/appStore';
import { formatDate, platformLabel, platformColor } from '../lib/format';

export function DashboardPage() {
  const { user } = useAppStore();
  const { data: activity = [] } = useQuery({
    queryKey: ['activity', user.id],
    queryFn: () => api.get(`/dashboard/activity?userId=${user.id}`),
  });

  return (
    <div className="space-y-10">
      <header>
        <div className="eyebrow mb-3">Thursday, December 10</div>
        <h1 className="display">Good morning, writer.</h1>
        <p className="text-ink-muted mt-3 max-w-xl">
          Your long-form ideas, threaded, cropped, and queued — ready to meet each platform on its own terms.
        </p>
      </header>

      <StatsGrid />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              eyebrow="Upcoming"
              title="Scheduled posts"
              action={
                <Link to="/scheduler">
                  <Button variant="ghost" size="sm">View calendar →</Button>
                </Link>
              }
            />
            {activity.length === 0 ? (
              <p className="text-sm text-ink-muted py-6 text-center">
                Nothing scheduled. Create a project and repurpose it to begin.
              </p>
            ) : (
              <ul className="divide-y hairline">
                {activity.slice(0, 6).map(s => (
                  <li key={s.id} className="py-3 flex items-center gap-4">
                    <span className={`text-[10px] px-2 py-0.5 border rounded-sm ${platformColor(s.post?.platform)}`}>
                      {platformLabel(s.post?.platform)}
                    </span>
                    <span className="text-sm text-ink-soft flex-1 truncate">
                      {s.post?.content?.slice(0, 80)}
                    </span>
                    <span className="text-xs text-ink-muted tabular-nums whitespace-nowrap">
                      {formatDate(s.runAt)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <PlatformBreakdown />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <QuickAction icon={FileText}  to="/projects/new"  title="Start a project"     hint="Paste a blog post or transcript" />
        <QuickAction icon={Wand2}     to="/projects"      title="Repurpose content"    hint="Turn long-form into threads" />
        <QuickAction icon={Calendar}  to="/scheduler"     title="Schedule a publish"   hint="Queue across platforms" />
      </div>
    </div>
  );
}

function QuickAction({ icon: Icon, to, title, hint }) {
  return (
    <Link to={to} className="card p-5 group hover:shadow-lift transition-shadow">
      <Icon className="w-5 h-5 text-accent mb-4" strokeWidth={1.75} />
      <div className="font-serif text-lg mb-1">{title}</div>
      <div className="text-xs text-ink-muted">{hint} →</div>
    </Link>
  );
}