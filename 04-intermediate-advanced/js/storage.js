// Small storage module: keeps browser persistence separate from UI logic.
const STORAGE_KEY = "weblab.tasks.v1";

export function readTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    // Validate the shape before trusting data read from storage.
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((task) =>
      task &&
      typeof task.id === "string" &&
      typeof task.title === "string" &&
      typeof task.completed === "boolean" &&
      ["low", "normal", "high"].includes(task.priority)
    );
  } catch (error) {
    console.warn("Saved task data could not be read.", error);
    return [];
  }
}

export function writeTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.error("Tasks could not be saved.", error);
    return false;
  }
}
