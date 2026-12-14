import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAppStore } from '../store/appStore';
import toast from 'react-hot-toast';

export function useRepurpose() {
  const qc = useQueryClient();
  const { user } = useAppStore();
  return useMutation({
    mutationFn: ({ projectId, platform, extraInstructions }) =>
      api.post('/repurpose', { userId: user.id, projectId, platform, extraInstructions }),
    onSuccess: (data, vars) => {
      qc.invalidateQueries({ queryKey: ['project', vars.projectId] });
      toast.success(`Thread drafted for ${vars.platform}`);
    },
    onError: (err) => toast.error(err.message),
  });
}