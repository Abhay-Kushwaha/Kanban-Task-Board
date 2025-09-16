// app.js → Entry point
import { renderTasks } from "./tasks.js";
import { setupForm } from "./events.js";
import { enableDragAndDrop } from "./dragdrop.js";

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
    renderTasks();
    setupForm();
    enableDragAndDrop();
});
