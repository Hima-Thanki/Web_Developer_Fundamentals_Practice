import { createTaskManager } from "./task-manager.js";

// Query page elements once. Keeping references avoids repeated DOM searches.
const elements = {
  menuToggle: document.querySelector("#menu-toggle"),
  nav: document.querySelector("#primary-nav"),
  themeToggle: document.querySelector("#theme-toggle"),
  taskForm: document.querySelector("#task-form"),
  taskTitle: document.querySelector("#task-title"),
  taskPriority: document.querySelector("#task-priority"),
  taskList: document.querySelector("#task-list"),
  emptyState: document.querySelector("#empty-state"),
  taskSummary: document.querySelector("#task-summary"),
  taskStatus: document.querySelector("#task-status"),
  search: document.querySelector("#task-search"),
  total: document.querySelector("#stat-total"),
  completed: document.querySelector("#stat-completed"),
  remaining: document.querySelector("#stat-remaining"),
  progress: document.querySelector("#task-progress"),
  progressText: document.querySelector("#progress-text"),
  clearCompleted: document.querySelector("#clear-completed"),
  contactForm: document.querySelector("#contact-form"),
  formStatus: document.querySelector("#form-status"),
  openDialog: document.querySelector("#open-dialog"),
  dialog: document.querySelector("#info-dialog"),
  loadUser: document.querySelector("#load-user"),
  cancelRequest: document.querySelector("#cancel-request"),
  apiResult: document.querySelector("#api-result")
};

// Escape text before placing it in an HTML string.
// This helper is used only for text inserted into the task template.
function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    };
    return entities[character];
  });
}

// Render function: converts the current state snapshot into visible UI.
function render(snapshot) {
  elements.total.textContent = snapshot.total;
  elements.completed.textContent = snapshot.completed;
  elements.remaining.textContent = snapshot.remaining;
  elements.progress.value = snapshot.percentage;
  elements.progressText.textContent = `${snapshot.percentage}%`;
  elements.taskSummary.textContent = `${snapshot.total} task${snapshot.total === 1 ? "" : "s"}`;
  elements.emptyState.hidden = snapshot.tasks.length > 0;

  elements.taskList.innerHTML = snapshot.tasks.map((task) => `
    <li class="task-item ${task.completed ? "is-complete" : ""}" data-task-id="${task.id}">
      <div class="task-main">
        <input type="checkbox" data-action="toggle" aria-label="Mark ${escapeHTML(task.title)} complete"
               ${task.completed ? "checked" : ""}>
        <span class="task-title">${escapeHTML(task.title)}</span>
        <span class="priority ${task.priority}">${task.priority}</span>
      </div>
      <button class="delete-task" data-action="delete" type="button">Delete</button>
    </li>
  `).join("");
}

const taskManager = createTaskManager(render);
render(taskManager.getSnapshot());

// Submit event: browser validation runs before this handler for valid forms.
elements.taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const added = taskManager.add(elements.taskTitle.value, elements.taskPriority.value);
  if (!added) {
    elements.taskTitle.focus();
    return;
  }

  elements.taskForm.reset();
  elements.taskTitle.focus();
  elements.taskStatus.textContent = "Task added.";
});

// Event delegation: one listener on the list handles events from child controls.
elements.taskList.addEventListener("click", (event) => {
  const button = event.target.closest('[data-action="delete"]');
  if (!button) return;

  const taskItem = button.closest("[data-task-id]");
  if (taskItem) {
    taskManager.remove(taskItem.dataset.taskId);
    elements.taskStatus.textContent = "Task deleted.";
  }
});

elements.taskList.addEventListener("change", (event) => {
  if (!event.target.matches('[data-action="toggle"]')) return;

  const taskItem = event.target.closest("[data-task-id]");
  if (taskItem) taskManager.toggle(taskItem.dataset.taskId);
});

// Filter controls also use event delegation.
document.querySelector(".filter-group").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  document.querySelectorAll("[data-filter]").forEach((filterButton) => {
    const selected = filterButton === button;
    filterButton.classList.toggle("is-active", selected);
    filterButton.setAttribute("aria-pressed", String(selected));
  });

  taskManager.setFilter(button.dataset.filter);
});

elements.search.addEventListener("input", (event) => {
  taskManager.setSearch(event.target.value);
});

elements.clearCompleted.addEventListener("click", () => {
  taskManager.clearCompleted();
  elements.taskStatus.textContent = "Completed tasks cleared.";
});

// Mobile menu: keep the expanded state in sync for assistive technology.
elements.menuToggle.addEventListener("click", () => {
  const isOpen = elements.menuToggle.getAttribute("aria-expanded") === "true";
  elements.menuToggle.setAttribute("aria-expanded", String(!isOpen));
  elements.nav.classList.toggle("is-open", !isOpen);
});

// Theme preference: state is stored locally and applied to the body.
const savedTheme = localStorage.getItem("weblab.theme");
if (savedTheme === "dark") document.body.dataset.theme = "dark";

function updateThemeButton() {
  const isDark = document.body.dataset.theme === "dark";
  elements.themeToggle.textContent = isDark ? "Use light theme" : "Use dark theme";
  elements.themeToggle.setAttribute("aria-pressed", String(isDark));
}
updateThemeButton();

elements.themeToggle.addEventListener("click", () => {
  const isDark = document.body.dataset.theme === "dark";
  if (isDark) {
    delete document.body.dataset.theme;
    localStorage.setItem("weblab.theme", "light");
  } else {
    document.body.dataset.theme = "dark";
    localStorage.setItem("weblab.theme", "dark");
  }
  updateThemeButton();
});

// Form validation enhancement. HTML required/type/minlength constraints still apply.
elements.contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!elements.contactForm.checkValidity()) {
    elements.contactForm.reportValidity();
    return;
  }

  const data = new FormData(elements.contactForm);
  const name = data.get("fullName").trim();
  elements.formStatus.textContent = `Thanks, ${name}. The form passed browser validation.`;
  elements.contactForm.reset();
});

// Native dialog API.
elements.openDialog.addEventListener("click", () => {
  elements.dialog.showModal();
});

// AbortController lets us cancel the current Fetch request.
let activeController = null;

elements.loadUser.addEventListener("click", async () => {
  // Cancel any older request before starting another.
  activeController?.abort();
  activeController = new AbortController();

  elements.loadUser.disabled = true;
  elements.cancelRequest.disabled = false;
  elements.apiResult.textContent = "Loading user data...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1", {
      signal: activeController.signal,
      headers: { Accept: "application/json" }
    });

    // fetch resolves for HTTP errors too, so inspect response.ok.
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const user = await response.json();
    elements.apiResult.textContent =
      `Name: ${user.name}\nEmail: ${user.email}\nWebsite: ${user.website}`;
  } catch (error) {
    if (error.name === "AbortError") {
      elements.apiResult.textContent = "Request cancelled.";
    } else {
      elements.apiResult.textContent = `Could not load data: ${error.message}`;
    }
  } finally {
    elements.loadUser.disabled = false;
    elements.cancelRequest.disabled = true;
    activeController = null;
  }
});

elements.cancelRequest.addEventListener("click", () => {
  activeController?.abort();
});
