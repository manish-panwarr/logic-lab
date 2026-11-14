export const TASK_CATEGORIES = [
  { value: "work", label: "Work" },
  { value: "study", label: "Study" },
  { value: "personal", label: "Personal" },
  { value: "health", label: "Health" },
];

export const TASK_PRIORITIES = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export const STATUS_FILTERS = [
  { value: "all", label: "All tasks" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
  { value: "overdue", label: "Overdue" },
];

export const SORT_OPTIONS = [
  { value: "createdAt", label: "Newest first" },
  { value: "dueDate", label: "Due date" },
  { value: "priority", label: "Priority" },
  { value: "title", label: "Title" },
];

export const PRIORITY_ORDER = {
  high: 0,
  medium: 1,
  low: 2,
};
