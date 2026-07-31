import { useState } from 'react';
import { api } from '../api/client.js';

export default function ReauthModal({ isOpen, onClose, onConfirm, title = "Security Verification Required" }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/auth/reauth', { password });
      onConfirm();
      setPassword('');
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
        <p className="mt-2 text-sm text-slate-500">Please enter your account password to verify your identity before performing this action.</p>
        
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-guard focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              required
              autoFocus
            />
          </div>
          
          {error && <p className="text-xs font-medium text-red-500">{error}</p>}
          
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => { setPassword(''); setError(''); onClose(); }}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Verify'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
