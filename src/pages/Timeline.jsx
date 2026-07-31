import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client.js';

export default function Timeline() {
  const { data: logs = [] } = useQuery({ queryKey: ['timeline'], queryFn: async () => (await api.get('/activity/timeline')).data.logs });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Activity Timeline</h1>
      <div className="rounded-lg bg-white shadow-soft ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        {logs.map((log) => (
          <div key={log._id} className="border-b border-slate-100 p-4 last:border-b-0 dark:border-slate-800">
            <div className="flex flex-wrap justify-between gap-2">
              <p className="font-semibold">{log.message}</p>
              <time className="text-sm text-slate-500">{new Date(log.createdAt).toLocaleString()}</time>
            </div>
            <p className="mt-1 text-sm text-slate-500">{log.type} · {log.severity}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
