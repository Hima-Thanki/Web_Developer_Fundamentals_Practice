import { readTasks, writeTasks } from "./storage.js";

// A closure: the private state is kept inside createTaskManager().
export function createTaskManager(onChange) {
  let tasks = readTasks();
  let activeFilter = "all";
  let searchTerm = "";

  function notify() {
    writeTasks(tasks);
    onChange(getSnapshot());
  }

  function getVisibleTasks() {
    return tasks.filter((task) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "active" && !task.completed) ||
        (activeFilter === "completed" && task.completed);

      const matchesSearch = task.title.toLowerCase().includes(searchTerm);
      return matchesFilter && matchesSearch;
    });
  }

  function getSnapshot() {
    const completed = tasks.filter((task) => task.completed).length;

    // Return copies so outside code cannot directly mutate private state.
    return {
      tasks: getVisibleTasks().map((task) => ({ ...task })),
      total: tasks.length,
      completed,
      remaining: tasks.length - completed,
      percentage: tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100)
    };
  }

  return {
    getSnapshot,

    add(title, priority) {
      const cleanTitle = title.trim();
      if (!cleanTitle) return false;

      tasks.unshift({
        id: crypto.randomUUID(),
        title: cleanTitle,
        priority,
        completed: false,
        createdAt: new Date().toISOString()
      });

      notify();
      return true;
    },

    toggle(id) {
      tasks = tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      );
      notify();
    },

    remove(id) {
      tasks = tasks.filter((task) => task.id !== id);
      notify();
    },

    clearCompleted() {
      tasks = tasks.filter((task) => !task.completed);
      notify();
    },

    setFilter(filter) {
      if (!["all", "active", "completed"].includes(filter)) return;
      activeFilter = filter;
      onChange(getSnapshot());
    },

    setSearch(value) {
      searchTerm = value.trim().toLowerCase();
      onChange(getSnapshot());
    }
  };
}
