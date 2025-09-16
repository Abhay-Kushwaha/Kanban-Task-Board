const STORAGE_KEY = "kanban-tasks";


// Retrieve tasks from localStorage
export function getTasks() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// Save tasks to localStorage
export function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
