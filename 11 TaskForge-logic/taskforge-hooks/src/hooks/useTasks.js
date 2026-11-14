
import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { initialTasks } from "../data/initialTasks.js";

import {
  getTaskStats,
} from "../utils/taskUtils.js";

const STORAGE_KEY = "taskforge.tasks.v1";

/**
 * Reads tasks from localStorage.
 *
 * Falls back to initial tasks if storage is unavailable
 * or the stored JSON is invalid.
 */
function loadTasks() {
  try {
    const storedValue = window.localStorage.getItem(
      STORAGE_KEY
    );

    if (!storedValue) {
      return initialTasks;
    }

    const parsed = JSON.parse(storedValue);

    if (!Array.isArray(parsed)) {
      return initialTasks;
    }

    return parsed;
  } catch (error) {
    console.error(
      "Failed to load tasks from localStorage:",
      error
    );

    return initialTasks;
  }
}

/**
 * Creates a unique task identifier.
 */
function createTaskId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 9)}`;
}

/**
 * Custom hook for task management.
 */
function useTasks() {
  const [tasks, setTasks] = useState(loadTasks);

  /**
   * Persist tasks whenever state changes.
   */
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
      );
    } catch (error) {
      console.error(
        "Failed to persist tasks:",
        error
      );
    }
  }, [tasks]);

  /**
   * Derived statistics.
   */
  const stats = useMemo(
    () => getTaskStats(tasks),
    [tasks]
  );

  /**
   * Add a new task.
   */
  const addTask = (taskInput) => {
    const timestamp = new Date().toISOString();

    const newTask = {
      ...taskInput,
      id: createTaskId(),
      completed: false,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    setTasks((currentTasks) => [
      newTask,
      ...currentTasks,
    ]);
  };

  /**
   * Update an existing task.
   */
  const updateTask = (taskId, updates) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              ...updates,
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    );
  };

  /**
   * Toggle task completion.
   */
  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    );
  };

  /**
   * Delete a task.
   */
  const deleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter(
        (task) => task.id !== taskId
      )
    );
  };

  /**
   * Remove all completed tasks.
   */
  const clearCompleted = () => {
    setTasks((currentTasks) =>
      currentTasks.filter(
        (task) => !task.completed
      )
    );
  };

  /**
   * Find a task by ID.
   */
  const getTaskById = (taskId) => {
    return tasks.find(
      (task) => task.id === taskId
    );
  };

  return {
    tasks,
    stats,

    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    getTaskById,
  };
}

export default useTasks;

export { filterAndSortTasks } from "../utils/taskUtils.js";
