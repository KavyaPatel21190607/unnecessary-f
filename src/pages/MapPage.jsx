import { useQuery } from '@tanstack/react-query';
import DeviceMap from '../components/DeviceMap.jsx';
import { useDevices } from '../hooks/useDevices.js';
import { api } from '../api/client.js';

export default function MapPage() {
  const { data: devices = [] } = useDevices();
  const device = devices[0];
  const { data: history = [] } = useQuery({ queryKey: ['history', device?._id], enabled: Boolean(device?._id), queryFn: async () => (await api.get(`/tracking/${device._id}/history`)).data.locations });
  const { data: geofences = [] } = useQuery({ queryKey: ['geofences'], queryFn: async () => (await api.get('/geofences')).data.geofences });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Live Map</h1>
      <DeviceMap location={device?.currentLocation} history={history} geofences={geofences} />
    </div>
  );
}
