
import Input from "../../../components/ui/Input.jsx";
import Select from "../../../components/ui/Select.jsx";

import {
  SORT_OPTIONS,
  STATUS_FILTERS,
  TASK_CATEGORIES,
  TASK_PRIORITIES,
} from "../../../constants/taskOptions.js";

/**
 * Adds an "All" option to a filter.
 */
function withAll(options, label) {
  return [
    {
      value: "all",
      label,
    },
    ...options,
  ];
}

function TaskFilters({
  filters,
  onChange,
}) {
  /**
   * Update one filter without overwriting other filters.
   */
  const update = (name, value) => {
    onChange((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }));
  };

  return (
    <div className="mb-5 grid gap-3 border-b border-slate-100 pb-5 sm:grid-cols-2 xl:grid-cols-5">

      {/* Search */}
      <div className="sm:col-span-2 xl:col-span-1">
        <Input
          id="task-search"
          type="search"
          label="Search"
          value={filters.search}
          onChange={(event) =>
            update("search", event.target.value)
          }
          placeholder="Search title, details, tags..."
        />
      </div>

      {/* Status */}
      <Select
        id="task-status-filter"
        label="Status"
        value={filters.status}
        onChange={(event) =>
          update("status", event.target.value)
        }
        options={STATUS_FILTERS}
      />

      {/* Priority */}
      <Select
        id="task-priority-filter"
        label="Priority"
        value={filters.priority}
        onChange={(event) =>
          update("priority", event.target.value)
        }
        options={withAll(
          TASK_PRIORITIES,
          "All priorities"
        )}
      />

      {/* Category */}
      <Select
        id="task-category-filter"
        label="Category"
        value={filters.category}
        onChange={(event) =>
          update("category", event.target.value)
        }
        options={withAll(
          TASK_CATEGORIES,
          "All categories"
        )}
      />

      {/* Sorting */}
      <Select
        id="task-sort"
        label="Sort by"
        value={filters.sortBy}
        onChange={(event) =>
          update("sortBy", event.target.value)
        }
        options={SORT_OPTIONS}
      />
    </div>
  );
}

export default TaskFilters;
