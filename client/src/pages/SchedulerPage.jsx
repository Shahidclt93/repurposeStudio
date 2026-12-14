import { useState, useMemo } from 'react';
import { addMonths, subMonths, format, startOfMonth } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSchedules } from '../hooks/useSchedules';
import { CalendarView } from '../components/scheduler/CalendarView';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { formatDate, platformLabel, platformColor } from '../lib/format';

export function SchedulerPage() {
  const [cursor, setCursor] = useState(new Date());

  const range = useMemo(() => ({
    from: startOfMonth(cursor).toISOString(),
    to: addMonths(cursor, 1).toISOString(),
  }), [cursor]);

  const { data: schedules = [] } = useSchedules(range);

  return (
    <div className="space-y-8">
      <header className="flex items-end justify-between">
        <div>
          <div className="eyebrow mb-3">Scheduler</div>
          <h1 className="display">{format(cursor, 'MMMM yyyy')}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setCursor(subMonths(cursor, 1))}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setCursor(new Date())}>Today</Button>
          <Button variant="outline" size="sm" onClick={() => setCursor(addMonths(cursor, 1))}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </header>

      <CalendarView schedules={schedules} cursor={cursor} />

      <Card>
        <CardHeader eyebrow="Queue" title={`All scheduled · ${schedules.length}`} />
        {schedules.length === 0 ? (
          <p className="text-sm text-ink-muted py-6 text-center">Nothing scheduled this month.</p>
        ) : (
          <ul className="divide-y hairline">
            {schedules.map(s => (
              <li key={s.id} className="py-3 flex items-center gap-4">
                <span className={`text-[10px] px-2 py-0.5 border rounded-sm ${platformColor(s.post?.platform)}`}>
                  {platformLabel(s.post?.platform)}
                </span>
                <span className="text-sm text-ink-soft flex-1 truncate">
                  {s.post?.content?.slice(0, 80)}
                </span>
                <span className="text-xs text-ink-muted tabular-nums">{formatDate(s.runAt)}</span>
                <span className={`text-[10px] uppercase tracking-wider ${
                  s.status === 'done' ? 'text-success' : s.status === 'failed' ? 'text-danger' : 'text-ink-muted'
                }`}>
                  {s.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}