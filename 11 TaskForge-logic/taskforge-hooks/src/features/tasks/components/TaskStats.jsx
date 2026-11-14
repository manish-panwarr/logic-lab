
const STAT_ITEMS = [
  {
    key: "total",
    label: "Total tasks",
    description: "Everything on your list",
    icon: "▤",
    iconClass: "bg-blue-50 text-blue-600",
  },
  {
    key: "completed",
    label: "Completed",
    description: "Successfully finished",
    icon: "✓",
    iconClass: "bg-emerald-50 text-emerald-600",
  },
  {
    key: "active",
    label: "Active",
    description: "Still in progress",
    icon: "◷",
    iconClass: "bg-amber-50 text-amber-600",
  },
  {
    key: "overdue",
    label: "Overdue",
    description: "Past their due date",
    icon: "!",
    iconClass: "bg-red-50 text-red-600",
  },
];

/**
 * Individual statistic card.
 */
function StatCard({ item, value }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {item.label}
        </p>

        <span
          aria-hidden="true"
          className={`flex size-10 items-center justify-center rounded-xl text-lg font-bold ${item.iconClass}`}
        >
          {item.icon}
        </span>
      </div>

      <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-400">
        {item.description}
      </p>
    </article>
  );
}

/**
 * Task statistics section.
 */
function TaskStats({ stats }) {
  return (
    <section
      aria-label="Task statistics"
      className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {STAT_ITEMS.map((item) => (
        <StatCard
          key={item.key}
          item={item}
          value={stats[item.key]}
        />
      ))}
    </section>
  );
}

export default TaskStats;
