
import { PRIORITY_ORDER } from "../constants/taskOptions.js";

/**
 * Checks whether a task is overdue.
 *
 * A task is overdue when:
 * 1. It is not completed.
 * 2. It has a due date.
 * 3. Its due date is before today's calendar date.
 */
export function isTaskOverdue(task, now = new Date()) {
  if (!task || task.completed || !task.dueDate) {
    return false;
  }

  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const dueDate = new Date(
    `${task.dueDate}T00:00:00`
  );

  if (Number.isNaN(dueDate.getTime())) {
    return false;
  }

  return dueDate < today;
}

/**
 * Filters and sorts tasks.
 *
 * Does not mutate the original tasks array.
 */
export function filterAndSortTasks(tasks, filters) {
  const normalizedQuery = filters.search
    .trim()
    .toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    // Search across title, description and tags.
    const searchableContent = [
      task.title,
      task.description,
      ...(task.tags ?? []),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      !normalizedQuery ||
      searchableContent.includes(normalizedQuery);

    // Status filter.
    const matchesStatus =
      filters.status === "all" ||
      (filters.status === "active" && !task.completed) ||
      (filters.status === "completed" && task.completed) ||
      (filters.status === "overdue" &&
        isTaskOverdue(task));

    // Priority filter.
    const matchesPriority =
      filters.priority === "all" ||
      task.priority === filters.priority;

    // Category filter.
    const matchesCategory =
      filters.category === "all" ||
      task.category === filters.category;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesCategory
    );
  });

  // Sort a copy instead of mutating the filtered source.
  return [...filteredTasks].sort((a, b) => {
    switch (filters.sortBy) {
      case "dueDate": {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return a.dueDate.localeCompare(b.dueDate);
      }

      case "priority":
        return (
          (PRIORITY_ORDER[a.priority] ?? 99) -
          (PRIORITY_ORDER[b.priority] ?? 99)
        );

      case "title":
        return a.title.localeCompare(b.title);

      case "createdAt":
      default:
        return (
          new Date(b.createdAt) -
          new Date(a.createdAt)
        );
    }
  });
}

/**
 * Calculates task statistics.
 */
export function getTaskStats(tasks) {
  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const active = tasks.length - completed;

  const overdue = tasks.filter(
    (task) => isTaskOverdue(task)
  ).length;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return {
    total: tasks.length,
    completed,
    active,
    overdue,
    progress,
  };
}

/**
 * Formats a date for display.
 */
export function formatDueDate(dateString) {
  if (!dateString) {
    return "No due date";
  }

  const date = new Date(
    `${dateString}T00:00:00`
  );

  if (Number.isNaN(date.getTime())) {
    return "Invalid date";
  }

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
