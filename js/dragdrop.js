// dragdrop.js → Drag & Drop logic
import { updateTaskStatus, renderTasks } from "./tasks.js";

let draggedId = null;

export function enableDragAndDrop() {
    // Task drag start
    document.addEventListener("dragstart", (e) => {
        if (e.target.classList.contains("task")) {
            draggedId = e.target.dataset.id;
        }
    });

    // Allow drop
    document.querySelectorAll(".task-list").forEach((list) => {
        list.addEventListener("dragover", (e) => {
            e.preventDefault();
            list.classList.add("drag-over");
        });

        list.addEventListener("dragleave", () => {
            list.classList.remove("drag-over");
        });

        list.addEventListener("drop", () => {
            list.classList.remove("drag-over");
            if (draggedId) {
                const newStatus = list.id;
                updateTaskStatus(draggedId, newStatus);
                renderTasks();
            }
            draggedId = null;
        });
    });
}
