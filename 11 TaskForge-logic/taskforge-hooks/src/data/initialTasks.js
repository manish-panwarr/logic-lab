
const daysFromNow = (days) => {
  const date = new Date();

  date.setDate(date.getDate() + days);

  return date.toISOString().slice(0, 10);
};

const now = Date.now();

export const initialTasks = [
  {
    id: "task-react-hooks",

    title: "Master React Hooks",

    description:
      "Revise useEffect, useMemo, useCallback and build two custom hooks.",

    completed: false,

    priority: "high",

    category: "study",

    dueDate: daysFromNow(2),

    tags: ["React", "Frontend"],

    createdAt: new Date(
      now - 1000 * 60 * 60 * 20
    ).toISOString(),

    updatedAt: new Date(
      now - 1000 * 60 * 60 * 20
    ).toISOString(),
  },

  {
    id: "task-dashboard",

    title: "Build TaskForge Dashboard",

    description:
      "Finish the task board, reusable components and responsive layout.",

    completed: true,

    priority: "high",

    category: "work",

    dueDate: daysFromNow(-1),

    tags: ["MERN", "Project"],

    createdAt: new Date(
      now - 1000 * 60 * 60 * 48
    ).toISOString(),

    updatedAt: new Date(
      now - 1000 * 60 * 60 * 3
    ).toISOString(),
  },

  {
    id: "task-java-dsa",

    title: "Practice Java DSA",

    description:
      "Solve array and hashmap problems. Document patterns and time complexity.",

    completed: false,

    priority: "medium",

    category: "study",

    dueDate: daysFromNow(1),

    tags: ["Java", "DSA"],

    createdAt: new Date(
      now - 1000 * 60 * 60 * 10
    ).toISOString(),

    updatedAt: new Date(
      now - 1000 * 60 * 60 * 10
    ).toISOString(),
  },

  {
    id: "task-workout",

    title: "Complete strength workout",

    description:
      "30-minute full-body workout followed by stretching.",

    completed: false,

    priority: "low",

    category: "health",

    dueDate: daysFromNow(3),

    tags: ["Fitness"],

    createdAt: new Date(
      now - 1000 * 60 * 60 * 5
    ).toISOString(),

    updatedAt: new Date(
      now - 1000 * 60 * 60 * 5
    ).toISOString(),
  },
];
