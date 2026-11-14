
import {
  useMemo,
  useState,
} from "react";

import Button from "../../../components/ui/Button.jsx";
import Badge from "../../../components/ui/Badge.jsx";

import useTasks, {
  filterAndSortTasks,
} from "../../../hooks/useTasks.js";

import TaskForm from "./TaskForm.jsx";
import TaskFilters from "./TaskFilters.jsx";
import TaskItem from "./TaskItem.jsx";
import TaskStats from "./TaskStats.jsx";
import TaskEmptyState from "./TaskEmptyState.jsx";

/**
 * Default filter configuration.
 */
const INITIAL_FILTERS = {
  search: "",
  status: "all",
  priority: "all",
  category: "all",
  sortBy: "createdAt",
};

/**
 * Returns today's formatted date.
 */
function getTodayLabel() {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());
}

function TaskBoard() {
  // Task state and operations.
  const {
    tasks,
    stats,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    clearCompleted,
  } = useTasks();

  // UI state.
  const [filters, setFilters] = useState(
    INITIAL_FILTERS
  );

  const [editingTask, setEditingTask] = useState(null);

  const [isFormOpen, setIsFormOpen] = useState(false);

  /**
   * Filtered and sorted tasks.
   *
   * Recalculate only when tasks or filters change.
   */
  const visibleTasks = useMemo(
    () => filterAndSortTasks(tasks, filters),
    [tasks, filters]
  );

  /**
   * Handle task creation.
   */
  const handleAddTask = (taskData) => {
    addTask(taskData);
    setIsFormOpen(false);
  };

  /**
   * Handle task editing.
   */
  const handleUpdateTask = (taskData) => {
    if (!editingTask) {
      return;
    }

    updateTask(editingTask.id, taskData);
    setEditingTask(null);
  };

  /**
   * Reset all filters.
   */
  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-4 py-8 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <div className="mb-3 flex items-center gap-2">

              <div className="flex size-9 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
                T
              </div>

              <span className="text-lg font-bold tracking-tight text-slate-900">
                TaskForge
              </span>

              <Badge tone="blue">
                Workspace
              </Badge>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              My Workspace
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Stay organized. Get things done.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">

            <p className="text-xs font-semibold tracking-wide text-slate-400">
              TODAY
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-700">
              {getTodayLabel()}
            </p>
          </div>
        </header>

        {/* Productivity section */}
        <section className="mb-6 rounded-2xl bg-slate-900 p-6 text-white shadow-sm sm:p-8">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div>
              <p className="text-sm font-medium text-slate-400">
                Your productivity
              </p>

              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                {stats.total > 0 && stats.progress === 100
                  ? "Everything completed!"
                  : "Keep making progress."}
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                You have completed {stats.completed} of {stats.total} tasks.
              </p>
            </div>

            <div
              className="flex size-24 shrink-0 flex-col items-center justify-center rounded-full border-4 border-blue-500/40"
              role="img"
              aria-label={`${stats.progress}% of tasks completed`}
            >
              <span className="text-2xl font-bold">
                {stats.progress}%
              </span>

              <span className="text-xs text-slate-400">
                Completed
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div
            className="mt-7 h-2 overflow-hidden rounded-full bg-slate-700"
            role="progressbar"
            aria-label="Task completion"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={stats.progress}
          >
            <div
              className="h-full rounded-full bg-blue-500 transition-all duration-500"
              style={{
                width: `${stats.progress}%`,
              }}
            />
          </div>
        </section>

        {/* Statistics */}
        <TaskStats stats={stats} />

        {/* Task management */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

          {/* Section header */}
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Manage your tasks
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Capture, prioritize and track your work.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">

              {stats.completed > 0 && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={clearCompleted}
                >
                  Clear completed ({stats.completed})
                </Button>
              )}

              <Button
                onClick={() => {
                  setEditingTask(null);
                  setIsFormOpen((open) => !open);
                }}
              >
                {isFormOpen ? "Close form" : "+ Add task"}
              </Button>
            </div>
          </div>

          {/* Create task form */}
          {isFormOpen && (
            <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50/40 p-4 sm:p-5">

              <h3 className="mb-4 font-semibold text-slate-800">
                Create a task
              </h3>

              <TaskForm
                onSubmit={handleAddTask}
                onCancel={() => setIsFormOpen(false)}
              />
            </div>
          )}

          {/* Edit task form */}
          {editingTask && (
            <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50/40 p-4 sm:p-5">

              <h3 className="mb-4 font-semibold text-slate-800">
                Edit task
              </h3>

              <TaskForm
                key={editingTask.id}
                initialTask={editingTask}
                onSubmit={handleUpdateTask}
                onCancel={() => setEditingTask(null)}
              />
            </div>
          )}

          {/* Filters */}
          <TaskFilters
            filters={filters}
            onChange={setFilters}
          />

          {/* List header */}
          <div className="mb-4 flex items-center justify-between gap-3">

            <h3 className="text-sm font-semibold text-slate-700">
              {filters.status === "all"
                ? "All tasks"
                : `${filters.status[0].toUpperCase()}${filters.status.slice(1)} tasks`}
            </h3>

            <span className="text-xs text-slate-400">
              Showing {visibleTasks.length} of {tasks.length}
            </span>
          </div>

          {/* Task list */}
          <div className="space-y-3">

            {visibleTasks.length > 0 ? (
              visibleTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onEdit={(selectedTask) => {
                    setIsFormOpen(false);
                    setEditingTask(selectedTask);
                  }}
                  onDelete={deleteTask}
                />
              ))
            ) : (
              <TaskEmptyState
                hasTasks={tasks.length > 0}
                onResetFilters={resetFilters}
              />
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-6 text-center text-xs text-slate-400">
          TaskForge · Keep focused. Keep building.
        </footer>

      </div>
    </main>
  );
}

export default TaskBoard;
