class Task {
  static nextId = 1;

  constructor(description) {
    this.id = Task.nextId++;
    this.description = description;
    this.completed = false;
  }

  toggle() {
    this.completed = !this.completed;
  }
}

const tasks = [];

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const counter = document.getElementById("counter");

function addTask(description) {
  const text = description.trim();
  if (!text) return;
  tasks.push(new Task(text));
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.toggle();
  render();
}

function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index !== -1) tasks.splice(index, 1);
  render();
}

function render() {
  list.innerHTML = "";

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No tasks yet. Add one above!";
    list.appendChild(empty);
  }

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "task completed" : "task";
    li.dataset.id = task.id;

    const span = document.createElement("span");
    span.className = "text";
    span.textContent = task.description;

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "✕";
    del.title = "Delete task";

    li.append(span, del);
    list.appendChild(li);
  });

  const done = tasks.filter((t) => t.completed).length;
  counter.textContent = `${done} of ${tasks.length} completed`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(input.value);
  input.value = "";
  input.focus();
});

list.addEventListener("click", (e) => {
  const li = e.target.closest("li.task");
  if (!li) return;
  const id = Number(li.dataset.id);
  if (e.target.classList.contains("delete")) deleteTask(id);
  else toggleTask(id);
});

render();
