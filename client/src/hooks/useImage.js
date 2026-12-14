import { useMutation } from '@tanstack/react-query';
import { api } from '../lib/api';
import toast from 'react-hot-toast';

export function useCropImage() {
  return useMutation({
    mutationFn: async ({ file, platform }) => {
      const form = new FormData();
      form.append('image', file);
      form.append('platform', platform);
      return api.upload('/images/crop', form);
    },
    onSuccess: () => toast.success('Image cropped'),
  });
}

export function useCropBatch() {
  return useMutation({
    mutationFn: async ({ file, platforms }) => {
      const form = new FormData();
      form.append('image', file);
      form.append('platforms', platforms.join(','));
      return api.upload('/images/crop-batch', form);
    },
  });
}

export function useRemoveBg() {
  return useMutation({
    mutationFn: async (file) => {
      const form = new FormData();
      form.append('image', file);
      return api.upload('/images/remove-bg', form);
    },
    onSuccess: () => toast.success('Background removed'),
  });
}