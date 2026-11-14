
function TaskEmptyState({
  hasTasks,
  onResetFilters,
}) {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 px-4 py-12 text-center">

      <div
        aria-hidden="true"
        className="mb-3 text-3xl"
      >
        {hasTasks ? "🎯" : "📝"}
      </div>

      <h3 className="font-semibold text-slate-800">
        {hasTasks
          ? "No matching tasks"
          : "No tasks yet"}
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        {hasTasks
          ? "Try changing your search or filters."
          : "Add your first task to get started."}
      </p>

      {hasTasks && (
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-3 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}

export default TaskEmptyState;
