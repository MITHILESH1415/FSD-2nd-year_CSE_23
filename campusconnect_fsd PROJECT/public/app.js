const API = "/api/tasks";
const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");
const filterSelect = document.getElementById("filterSelect");
let tasks = [];

document.getElementById("todayLabel").textContent =
  new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date());

async function request(url, options = {}) {
  const response = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Something went wrong");
  return data;
}
async function loadTasks() {
  try { tasks = await request(API); render(); }
  catch (error) { taskList.innerHTML = `<p class="form-message">${escapeHtml(error.message)}. Please refresh the page.</p>`; }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
function render() {
  const completed = tasks.filter(t => t.completed).length;
  document.getElementById("totalCount").textContent = tasks.length;
  document.getElementById("doneCount").textContent = completed;
  document.getElementById("pendingCount").textContent = tasks.length - completed;
  const filter = filterSelect.value;
  const visible = tasks.filter(t => filter === "all" || (filter === "completed" ? t.completed : !t.completed));
  if (!visible.length) {
    taskList.innerHTML = `<div class="empty-state"><span>✦</span><h3>${tasks.length ? "No tasks in this view" : "Nothing on your list yet"}</h3><p>${tasks.length ? "Try another filter." : "Add your first task to get started."}</p></div>`;
    return;
  }
  taskList.innerHTML = visible.map(task => `
    <article class="task-item ${task.completed ? "done" : ""}">
      <input class="task-check" type="checkbox" aria-label="Mark ${escapeHtml(task.title)} complete" data-action="toggle" data-id="${task.id}" ${task.completed ? "checked" : ""}>
      <div class="task-info"><div class="task-title">${escapeHtml(task.title)}</div>
      <div class="task-meta">${escapeHtml(task.subject || "General")}${task.dueDate ? " · Due " + escapeHtml(new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-IN", {day:"numeric",month:"short"})) : ""}</div></div>
      <div class="task-actions"><button class="icon-btn delete-btn" data-action="delete" data-id="${task.id}" aria-label="Delete task">Delete</button></div>
    </article>`).join("");
}
taskForm.addEventListener("submit", async event => {
  event.preventDefault();
  const form = new FormData(taskForm);
  const message = document.getElementById("formMessage");
  try {
    await request(API, { method: "POST", body: JSON.stringify({ title: form.get("title"), subject: form.get("subject"), dueDate: form.get("dueDate") }) });
    taskForm.reset(); message.textContent = "Task added successfully."; await loadTasks();
  } catch (error) { message.textContent = error.message; }
});
taskList.addEventListener("change", async event => {
  const control = event.target.closest('[data-action="toggle"]');
  if (!control) return;
  const task = tasks.find(t => t.id === control.dataset.id);
  if (!task) return;
  try { await request(`${API}/${task.id}`, { method: "PUT", body: JSON.stringify({ completed: control.checked }) }); await loadTasks(); }
  catch (error) { alert(error.message); }
});
taskList.addEventListener("click", async event => {
  const button = event.target.closest('[data-action="delete"]');
  if (!button) return;
  if (!confirm("Delete this task?")) return;
  try { await request(`${API}/${button.dataset.id}`, { method: "DELETE" }); await loadTasks(); }
  catch (error) { alert(error.message); }
});
filterSelect.addEventListener("change", render);
loadTasks();