
import { useState } from "react";

import Button from "../../../components/ui/Button.jsx";
import Input from "../../../components/ui/Input.jsx";
import Select from "../../../components/ui/Select.jsx";

import {
  TASK_CATEGORIES,
  TASK_PRIORITIES,
} from "../../../constants/taskOptions.js";

const EMPTY_FORM = {
  title: "",
  description: "",
  category: "work",
  priority: "medium",
  dueDate: "",
  tags: "",
};

/**
 * Converts an existing task into form values.
 */
function toFormValues(task) {
  if (!task) {
    return EMPTY_FORM;
  }

  return {
    title: task.title ?? "",
    description: task.description ?? "",
    category: task.category ?? "work",
    priority: task.priority ?? "medium",
    dueDate: task.dueDate ?? "",
    tags: (task.tags ?? []).join(", "),
  };
}

function TaskForm({
  initialTask = null,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState(
    () => toFormValues(initialTask)
  );

  const [error, setError] = useState("");

  /**
   * Handle individual field changes.
   */
  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    if (name === "title") {
      setError("");
    }
  };

  /**
   * Handle form submission.
   */
  const handleSubmit = (event) => {
    event.preventDefault();

    const title = form.title.trim();

    if (!title) {
      setError("A task title is required.");
      return;
    }

    const tags = [
      ...new Set(
        form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      ),
    ];

    const taskData = {
      title,
      description: form.description.trim(),
      category: form.category,
      priority: form.priority,
      dueDate: form.dueDate,
      tags,
    };

    onSubmit(taskData);

    // Reset only when creating a new task.
    if (!initialTask) {
      setForm(EMPTY_FORM);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">

        {/* Task title */}
        <div className="sm:col-span-2">
          <Input
            id="task-title"
            name="title"
            label="Task title"
            value={form.title}
            onChange={updateField}
            placeholder="What needs to be done?"
            maxLength={120}
            required
            autoFocus
            error={error}
          />
        </div>

        {/* Description */}
        <div className="sm:col-span-2">
          <label
            htmlFor="task-description"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Description

            <span className="font-normal text-slate-400">
              {" "}(optional)
            </span>
          </label>

          <textarea
            id="task-description"
            name="description"
            value={form.description}
            onChange={updateField}
            rows={3}
            maxLength={500}
            placeholder="Add useful context or a definition of done..."
            className="w-full resize-y rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Category */}
        <Select
          id="task-category"
          name="category"
          label="Category"
          value={form.category}
          onChange={updateField}
          options={TASK_CATEGORIES}
        />

        {/* Priority */}
        <Select
          id="task-priority"
          name="priority"
          label="Priority"
          value={form.priority}
          onChange={updateField}
          options={TASK_PRIORITIES}
        />

        {/* Due date */}
        <Input
          id="task-due-date"
          name="dueDate"
          label="Due date"
          type="date"
          value={form.dueDate}
          onChange={updateField}
        />

        {/* Tags */}
        <Input
          id="task-tags"
          name="tags"
          label="Tags"
          value={form.tags}
          onChange={updateField}
          placeholder="React, Learning, Sprint"
        />
      </div>

      {/* Form actions */}
      <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">

        {onCancel && (
          <Button
            variant="secondary"
            onClick={onCancel}
          >
            Cancel
          </Button>
        )}

        <Button type="submit">
          {initialTask ? "Save changes" : "+ Add task"}
        </Button>
      </div>
    </form>
  );
}

export default TaskForm;
