import { useState } from 'react';
import { format } from 'date-fns';
import { X, Calendar } from 'lucide-react';
import { Button } from '../ui/Button';
import { useCreateSchedule } from '../../hooks/useSchedules';
import toast from 'react-hot-toast';

export function ScheduleModal({ postId, onClose }) {
  const [dateTime, setDateTime] = useState(
    format(new Date(Date.now() + 3600000), "yyyy-MM-dd'T'HH:mm")
  );
  const create = useCreateSchedule();

  async function handleSchedule() {
    try {
      await create.mutateAsync({ postId, runAt: new Date(dateTime).toISOString() });
      onClose();
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="card max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-accent" strokeWidth={1.75} />
            <h3 className="font-serif text-xl">Schedule post</h3>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-sm hover:bg-paper-dark">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mb-6">
          <label className="eyebrow mb-2 block">Date & time</label>
          <input
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            className="w-full h-10 px-3 border border-rule rounded-sm bg-white text-sm outline-none focus:border-ink-soft"
          />
          <p className="text-xs text-ink-muted mt-2">
            Post will be published at this time. You can change it later in the scheduler.
          </p>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleSchedule} disabled={create.isPending} className="flex-1">
            {create.isPending ? 'Scheduling…' : 'Schedule'}
          </Button>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}