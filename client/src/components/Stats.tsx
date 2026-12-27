export interface Stat {
  value: string;
  label: string;
}

/** A row of headline figures. */
export default function Stats({ stats, className }: { stats: Stat[]; className: string }) {
  return (
    <dl className={`grid gap-x-8 gap-y-6 ${className}`}>
      {stats.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse justify-end border-l border-line pl-4">
          <dt className="mt-1 text-sm text-muted">{label}</dt>
          <dd className="text-2xl font-medium tracking-tight sm:text-3xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
