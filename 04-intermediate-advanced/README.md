# Web Engineering Lab — Intermediate to Advanced

A runnable project for practising stronger HTML, CSS and JavaScript skills.

## Run locally

Because JavaScript uses ES modules, run this project through a local development server.
Do not open `index.html` directly with a `file://` URL.

### Option 1: VS Code Live Server
1. Open this folder in VS Code.
2. Install the **Live Server** extension if it is not installed.
3. Right-click `index.html` and select **Open with Live Server**.

### Option 2: Python local server
From this project folder, run:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500` in your browser.

## Folder structure

```text
Web_Fundamentals_Intermediate_Advanced/
├── index.html
├── styles.css
├── README.md
└── js/
    ├── app.js
    ├── task-manager.js
    └── storage.js
```

## HTML topics

- Semantic landmarks and accessible navigation
- Skip links, accessible names and live regions
- Native dialog, details/summary, progress and output
- Forms, labels, autocomplete and constraint validation
- Responsive viewport and metadata

## CSS topics

- Cascade layers with `@layer`
- Custom properties and theme tokens
- Logical properties such as `margin-block` and `inset-inline`
- Grid and Flexbox composition
- `clamp()`, `min()`, `max()` and `color-mix()`
- Sticky positioning, backdrop-filter and transitions
- Focus-visible, pseudo-elements and reduced motion
- Responsive breakpoints and dark theme variables

## JavaScript topics

- ES modules (`import` / `export`)
- Closures and encapsulated state
- Immutable updates with `map()` and `filter()`
- Derived state and rendering
- Event delegation and `closest()`
- FormData and browser validation
- localStorage with JSON parsing and defensive validation
- Fetch API, async/await, HTTP error checks
- AbortController for request cancellation
- DOM APIs, template rendering and safe text escaping

## Suggested exercises

1. Add due dates to tasks and sort by date.
2. Add an edit-task feature using a dialog.
3. Add task categories and category filtering.
4. Add a retry button when the API request fails.
5. Replace the sample API with another public test API.
6. Add keyboard shortcuts, with care not to override browser shortcuts.
7. Refactor rendering to avoid replacing the entire list on every update.
8. Write unit tests for the task manager's add, toggle, remove and filter logic.
9. Add automated accessibility checks and test keyboard-only navigation.
10. Add a build tool only when you understand why the project needs one.

## Important

This is an educational front-end project, not a production task application. Client-side localStorage is not secure storage and this project has no authentication or backend database.
