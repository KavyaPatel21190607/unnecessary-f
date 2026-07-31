import { ShieldCheck } from 'lucide-react';

export default function AuthCard({ title, children }) {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 p-4 dark:bg-slate-950">
      <section className="w-full max-w-md rounded-lg bg-white p-6 shadow-soft ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-guard text-white"><ShieldCheck /></div>
          <div>
            <h1 className="text-xl font-bold">{title}</h1>
            <p className="text-sm text-slate-500">SecureGuard dashboard</p>
          </div>
        </div>
        {children}
      </section>
    </main>
  );
}
