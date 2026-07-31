import { Battery, MapPin, PlugZap, Radio, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import MetricCard from '../components/MetricCard.jsx';
import CommandPanel from '../components/CommandPanel.jsx';
import DeviceMap from '../components/DeviceMap.jsx';
import { useDevices } from '../hooks/useDevices.js';
import { useLiveUpdates } from '../hooks/useLiveUpdates.js';
import { api } from '../api/client.js';

export default function Dashboard() {
  const { data: devices = [] } = useDevices();
  const device = devices[0];
  const location = device?.currentLocation;
  const { data: history = [] } = useQuery({
    queryKey: ['history', device?._id],
    enabled: Boolean(device?._id),
    queryFn: async () => (await api.get('/tracking/' + device._id + '/history?limit=300')).data.locations
  });

  const formatCoord = (val) => {
    if (val == null) return 'Unknown';
    const num = typeof val === 'number' ? val : parseFloat(val);
    return isNaN(num) ? 'Encrypted' : num.toFixed(3);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-slate-500">Current device status and quick controls.</p>
        </div>
        <Link className="rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-950" to="/devices">Manage devices</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard label="Device" value={device?.name || 'No device'} detail={device?.model} icon={Smartphone} />
        <MetricCard label="Battery" value={`${device?.battery?.percent ?? 0}%`} detail={device?.battery?.health || 'Unknown'} icon={Battery} />
        <MetricCard label="Charging" value={device?.battery?.charging ? 'Yes' : 'No'} icon={PlugZap} />
        <MetricCard label="Status" value={device?.status || 'offline'} icon={Radio} tone={device?.theftModeEnabled ? 'danger' : 'default'} />
        <MetricCard label="Location" value={location ? `${formatCoord(location.latitude)}, ${formatCoord(location.longitude)}` : 'Unknown'} icon={MapPin} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <DeviceMap location={location} history={history} />
        <CommandPanel deviceId={device?._id} />
      </div>
    </div>
  );
}


