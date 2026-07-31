export default function MetricCard({ label, value, detail, tone = 'default', icon: Icon }) {
  const ring = tone === 'danger' ? 'ring-rose-200 dark:ring-rose-900' : 'ring-slate-200 dark:ring-slate-800';
  return (
    <section className={`rounded-lg bg-white p-4 shadow-soft ring-1 ${ring} dark:bg-slate-900`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold">{value}</p>
        </div>
        {Icon ? <Icon className="h-6 w-6 text-guard" /> : null}
      </div>
      {detail ? <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{detail}</p> : null}
    </section>
  );
}
