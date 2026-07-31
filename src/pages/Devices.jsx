import { Link } from 'react-router-dom';
import { Smartphone } from 'lucide-react';
import { useDevices } from '../hooks/useDevices.js';

export default function Devices() {
  const { data: devices = [], isLoading } = useDevices();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Devices</h1>
      {isLoading ? <p>Loading devices...</p> : null}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {devices.map((device) => (
          <Link key={device._id} to={`/devices/${device._id}`} className="rounded-lg bg-white p-4 shadow-soft ring-1 ring-slate-200 transition hover:-translate-y-0.5 dark:bg-slate-900 dark:ring-slate-800">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-teal-50 text-guard dark:bg-teal-950"><Smartphone /></div>
              <div>
                <h2 className="font-bold">{device.name}</h2>
                <p className="text-sm text-slate-500">{device.model || device.deviceId}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
              <span>{device.status}</span>
              <span>{device.battery?.percent ?? 0}%</span>
              <span>{device.battery?.charging ? 'Charging' : 'Battery'}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
