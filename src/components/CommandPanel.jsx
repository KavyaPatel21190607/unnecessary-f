import { useState } from 'react';
import { BellRing, Camera, Flashlight, Lock, MessageSquare, Radio, ShieldAlert, Video, XCircle } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Button from './Button.jsx';
import ReauthModal from './ReauthModal.jsx';
import { api } from '../api/client.js';

const commands = [
  ['ring', 'Ring', BellRing, 'primary'],
  ['stop-ring', 'Stop Ring', XCircle, 'muted'],
  ['lock', 'Lock', Lock, 'dark'],
  ['start-tracking', 'Start Tracking', Radio, 'primary'],
  ['stop-tracking', 'Stop Tracking', XCircle, 'muted'],
  ['flashlight', 'Flashlight SOS', Flashlight, 'primary'],
  ['stop-flashlight', 'Stop Flashlight', XCircle, 'muted'],
  ['capture-photo', 'Capture Photo', Camera, 'primary'],
  ['capture-video', 'Capture Video', Video, 'primary'],
  ['enable-theft-mode', 'Theft Mode', ShieldAlert, 'danger'],
  ['disable-theft-mode', 'Disable Theft', XCircle, 'muted']
];

export default function CommandPanel({ deviceId }) {
  const queryClient = useQueryClient();
  const [pendingAction, setPendingAction] = useState(null);

  const mutation = useMutation({
    mutationFn: ({ endpoint, payload }) => api.post(`/commands/${deviceId}/${endpoint}`, payload || {}),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['commands', deviceId] })
  });

  const handleCommandClick = (endpoint, payload) => {
    if (['lock', 'enable-theft-mode', 'remote-message'].includes(endpoint)) {
      setPendingAction({ endpoint, payload });
    } else {
      mutation.mutate({ endpoint, payload });
    }
  };

  const message = () => {
    const text = window.prompt('Remote message');
    if (text) handleCommandClick('remote-message', { message: text });
  };

  return (
    <section className="rounded-lg bg-white p-4 shadow-soft ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-bold">Remote Controls</h2>
        {mutation.isPending ? <span className="text-sm text-slate-500">Sending...</span> : null}
      </div>
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {commands.map(([endpoint, label, Icon, variant]) => (
          <Button key={endpoint} variant={variant} disabled={!deviceId || mutation.isPending} onClick={() => handleCommandClick(endpoint)}>
            <Icon className="h-4 w-4" /> {label}
          </Button>
        ))}
        <Button variant="dark" disabled={!deviceId || mutation.isPending} onClick={message}><MessageSquare className="h-4 w-4" /> Display Message</Button>
      </div>

      <ReauthModal
        isOpen={Boolean(pendingAction)}
        onClose={() => setPendingAction(null)}
        onConfirm={() => {
          if (pendingAction) {
            mutation.mutate(pendingAction);
          }
        }}
      />
    </section>
  );
}

