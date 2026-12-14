import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAppStore } from '../store/appStore';
import toast from 'react-hot-toast';

export function useSchedules(range) {
  const { user } = useAppStore();
  return useQuery({
    queryKey: ['schedules', user.id, range?.from, range?.to],
    queryFn: () => {
      const params = new URLSearchParams({ userId: user.id });
      if (range?.from) params.set('from', range.from);
      if (range?.to) params.set('to', range.to);
      return api.get(`/schedules?${params}`);
    },
  });
}

export function useCreateSchedule() {
  const qc = useQueryClient();
  const { user } = useAppStore();
  return useMutation({
    mutationFn: ({ postId, runAt }) =>
      api.post('/schedules', { userId: user.id, postId, runAt }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['schedules'] });
      toast.success('Post scheduled');
    },
  });
}