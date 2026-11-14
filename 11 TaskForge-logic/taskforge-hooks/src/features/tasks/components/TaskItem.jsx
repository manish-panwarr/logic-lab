
import Badge from "../../../components/ui/Badge.jsx";
import Button from "../../../components/ui/Button.jsx";

import {
  formatDueDate,
  isTaskOverdue,
} from "../../../utils/taskUtils.js";

const PRIORITY_TONE = {
  high: "red",
  medium: "amber",
  low: "green",
};

const CATEGORY_LABELS = {
  work: "Work",
  study: "Study",
  personal: "Personal",
  health: "Health",
};

function TaskItem({
  task,
  onToggle,
  onEdit,
  onDelete,
}) {
  const overdue = isTaskOverdue(task);

  return (
    <article
      className={[
        "group rounded-xl border p-4 transition",
        task.completed
          ? "border-slate-100 bg-slate-50/70"
          : "border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm",
      ].join(" ")}
    >
      <div className="flex items-start gap-3">

        {/* Completion checkbox */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`${
            task.completed ? "Reopen" : "Complete"
          } ${task.title}`}
          className="mt-1 size-5 shrink-0 cursor-pointer accent-blue-600"
        />

        {/* Task content */}
        <div className="min-w-0 flex-1">

          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={[
                "break-words text-sm font-semibold",
                task.completed
                  ? "text-slate-400 line-through"
                  : "text-slate-800",
              ].join(" ")}
            >
              {task.title}
            </h3>

            <Badge
              tone={
                task.completed
                  ? "green"
                  : PRIORITY_TONE[task.priority]
              }
            >
              {task.completed
                ? "Completed"
                : `${task.priority} priority`}
            </Badge>
          </div>

          {/* Description */}
          {task.description && (
            <p className="mt-1.5 whitespace-pre-wrap text-sm leading-6 text-slate-500">
              {task.description}
            </p>
          )}

          {/* Metadata */}
          <div className="mt-3 flex flex-wrap items-center gap-2">

            <Badge tone="blue">
              {CATEGORY_LABELS[task.category] ?? task.category}
            </Badge>

            {task.dueDate && (
              <Badge tone={overdue ? "red" : "slate"}>
                {overdue ? "Overdue · " : "Due · "}
                {formatDueDate(task.dueDate)}
              </Badge>
            )}

            {(task.tags ?? []).map((tag) => (
              <Badge key={tag} tone="violet">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1">

          <Button
            size="sm"
            variant="ghost"
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
          >
            Edit
          </Button>

          <Button
            size="sm"
            variant="danger"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
          >
            Delete
          </Button>
        </div>
      </div>
    </article>
  );
}

export default TaskItem;
