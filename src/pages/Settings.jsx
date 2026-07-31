import { Moon, Sun } from 'lucide-react';
import Button from '../components/Button.jsx';

export default function Settings() {
  function toggleDark() {
    document.documentElement.classList.toggle('dark');
  }
  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">Settings</h1>
      <section className="rounded-lg bg-white p-4 shadow-soft ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <h2 className="font-bold">Appearance</h2>
        <p className="mt-1 text-sm text-slate-500">Switch between light and dark dashboard modes.</p>
        <Button className="mt-4" variant="muted" onClick={toggleDark}><Sun className="h-4 w-4" /><Moon className="h-4 w-4" /> Toggle theme</Button>
      </section>
    </div>
  );
}
