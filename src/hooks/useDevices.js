import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client.js';

export function useDevices() {
  return useQuery({
    queryKey: ['devices'],
    queryFn: async () => (await api.get('/devices')).data.devices
  });
}
