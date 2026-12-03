import { createEl, delay } from "./modules/domUtils.js";
import { TaskStore } from "./modules/taskStore.js";

const store = new TaskStore();
const listEl = document.getElementById("task-list");
const formEl = document.getElementById("task-form");
const inputEl = document.getElementById("task-input");

function renderTasks() {
  listEl.innerHTML = "";
  store.items.forEach((item) => {
    const li = createEl("li", { class: `task-item ${item.done ? "done" : ""}`, "data-id": item.id });
    const label = createEl("span", {}, item.title);
    const controls = createEl("div", { style: "display:flex;gap:0.4rem;" });
    const toggleBtn = createEl("button", { type: "button", class: "sp-btn", "data-action": "toggle" }, item.done ? "Undo" : "Done");
    const delBtn = createEl("button", { type: "button", class: "sp-btn", "data-action": "delete" }, "Delete");
    controls.append(toggleBtn, delBtn);
    li.append(label, controls);
    listEl.appendChild(li);
  });
}

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;
  store.add(text);
  inputEl.value = "";
  renderTasks();
});

// Event Delegation on parent <ul>
listEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = Number(btn.closest("li").dataset.id);
  if (btn.dataset.action === "toggle") store.toggle(id);
  if (btn.dataset.action === "delete") store.remove(id);
  renderTasks();
});

// Capturing vs Bubbling Demo
const outer = document.getElementById("outer-box");
const middle = document.getElementById("middle-box");
const inner = document.getElementById("inner-btn");
const logBox = document.getElementById("event-log");
const stopCheckbox = document.getElementById("stop-prop");
let trace = [];

function record(msg) {
  trace.push(msg);
  logBox.textContent = trace.join("\n");
}

outer.addEventListener("click", () => { trace = []; record("1. [CAPTURE] Outer Div"); }, true);
middle.addEventListener("click", () => record("2. [CAPTURE] Middle Div"), true);
inner.addEventListener("click", (e) => {
  record("3. [TARGET] Inner Button Clicked");
  if (stopCheckbox.checked) {
    e.stopPropagation();
    record("   -> stopPropagation() invoked! Bubbling halted.");
  }
});
middle.addEventListener("click", () => record("4. [BUBBLE] Middle Div"), false);
outer.addEventListener("click", () => record("5. [BUBBLE] Outer Div"), false);

// Async/Await Demo
document.getElementById("async-fetch-btn").addEventListener("click", async () => {
  const out = document.getElementById("async-out");
  out.textContent = "Awaiting simulated ES6 async Promise...";
  const data = await delay(500, { module: "ES6", tasksCount: store.items.length, status: "hydrated" });
  out.textContent = "Resolved:\n" + JSON.stringify(data, null, 2);
});

renderTasks();
