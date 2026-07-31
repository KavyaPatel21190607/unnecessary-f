import { useAuth } from '../state/AuthContext.jsx';

export default function Profile() {
  const { user } = useAuth();
  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">Profile</h1>
      <section className="rounded-lg bg-white p-4 shadow-soft ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <dl className="grid gap-3 sm:grid-cols-2">
          <div><dt className="text-sm text-slate-500">Name</dt><dd className="font-semibold">{user?.name}</dd></div>
          <div><dt className="text-sm text-slate-500">Email</dt><dd className="font-semibold">{user?.email}</dd></div>
          <div><dt className="text-sm text-slate-500">Role</dt><dd className="font-semibold">{user?.role}</dd></div>
          <div><dt className="text-sm text-slate-500">Emergency Contact</dt><dd className="font-semibold">{user?.emergencyContact || 'Not set'}</dd></div>
        </dl>
      </section>
    </div>
  );
}
