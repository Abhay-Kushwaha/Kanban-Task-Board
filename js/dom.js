//  Create a new task card element

export function createTaskElement(task) {
    const div = document.createElement("div");
    div.className = "task";
    div.draggable = true;
    div.dataset.id = task.id;
    div.innerHTML = `
    <strong>${task.title}</strong>
    <p>${task.description}</p>
  `;
    return div;
}
