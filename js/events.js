// Event bindings
import { addTask, renderTasks } from "./tasks.js";

export function setupForm() {
    const form = document.getElementById("taskForm");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("taskTitle").value.trim();
        const desc = document.getElementById("taskDesc").value.trim();

        if (!title || !desc) return;

        addTask(title, desc);
        renderTasks();
        form.reset();
    });
}
