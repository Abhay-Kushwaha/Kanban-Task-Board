import { createTaskElement } from "./dom.js";
import { saveTasks, getTasks } from "./storage.js";

let tasks = getTasks();

// Add a new task to Local storage

export function addTask(title, description) {
    const newTask = {
        id: Date.now().toString(),
        title,
        description,
        status: "todo",
    };
    tasks.push(newTask);
    saveTasks(tasks);
    return newTask;
}

// Render all tasks into the board

export function renderTasks() {
    // Clear columns first
    ["todo", "in-progress", "done"].forEach((col) => {
        document.getElementById(col).innerHTML = "";
    });
    tasks.forEach((task) => {
        const col = document.getElementById(task.status);
        if (col) {
            const el = createTaskElement(task);
            col.appendChild(el);
        }
    });
}


// Update task status

export function updateTaskStatus(id, newStatus) {
    tasks = tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
    );
    saveTasks(tasks);
}
