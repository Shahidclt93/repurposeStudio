import { useMemo } from 'react';
import {
  startOfMonth, endOfMonth, eachDayOfInterval, format, isSameMonth,
  isToday, isSameDay, startOfWeek, endOfWeek,
} from 'date-fns';
import { clsx } from 'clsx';
import { platformColor } from '../../lib/format';

export function CalendarView({ schedules, cursor, onSelectDay, onSelectSchedule }) {
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursor), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(cursor), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [cursor]);

  const byDay = useMemo(() => {
    const map = new Map();
    for (const s of schedules || []) {
      const key = format(new Date(s.runAt), 'yyyy-MM-dd');
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(s);
    }
    return map;
  }, [schedules]);

  return (
    <div className="card overflow-hidden">
      <div className="grid grid-cols-7 hairline-b">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
          <div key={d} className="eyebrow px-3 py-3 text-center">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day, i) => {
          const key = format(day, 'yyyy-MM-dd');
          const items = byDay.get(key) || [];
          const inMonth = isSameMonth(day, cursor);
          return (
            <button
              key={i}
              onClick={() => onSelectDay?.(day)}
              className={clsx(
                'min-h-[110px] p-2 text-left border-r hairline-b last:border-r-0 transition-colors hover:bg-paper-dark',
                !inMonth && 'opacity-40'
              )}
            >
              <div className={clsx(
                'text-xs font-medium mb-1.5',
                isToday(day) ? 'text-accent' : 'text-ink-muted'
              )}>
                {format(day, 'd')}
              </div>
              <div className="space-y-1">
                {items.slice(0, 3).map(s => (
                  <div
                    key={s.id}
                    onClick={(e) => { e.stopPropagation(); onSelectSchedule?.(s); }}
                    className={clsx(
                      'text-[10px] px-1.5 py-1 border rounded-sm truncate cursor-pointer',
                      platformColor(s.post?.platform)
                    )}
                  >
                    {s.post?.content?.slice(0, 24) || 'Post'}
                  </div>
                ))}
                {items.length > 3 && (
                  <div className="text-[10px] text-ink-muted">+{items.length - 3} more</div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}