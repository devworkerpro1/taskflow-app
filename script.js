const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskName = input.value.trim();

  if (!taskName) return;

  const item = document.createElement("li");
  const text = document.createElement("span");
  const deleteButton = document.createElement("button");

  text.textContent = taskName;
  deleteButton.textContent = "Delete";

  text.addEventListener("click", () => {
    item.classList.toggle("completed");
  });

  deleteButton.addEventListener("click", () => {
    item.remove();
    taskCount.textContent =  `Total Tasks: ${taskList.children.length}`
  });

  item.append(text, deleteButton);
  taskList.appendChild(item);
  taskCount.textContent = `Total Tasks: ${taskList.children.length}`

  input.value = "";
})
