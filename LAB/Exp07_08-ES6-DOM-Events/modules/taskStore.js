const STORAGE_KEY = "upes_exp07_tasks";

export class TaskStore {
  constructor() {
    const raw = localStorage.getItem(STORAGE_KEY);
    this.items = raw
      ? JSON.parse(raw)
      : [
          { id: 1, title: "Refactor code into ES6 Modules", done: true },
          { id: 2, title: "Implement DOM Event Delegation", done: false }
        ];
  }

  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
  }

  add(title) {
    this.items.push({ id: Date.now(), title, done: false });
    this.save();
  }

  toggle(id) {
    this.items = this.items.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    this.save();
  }

  remove(id) {
    this.items = this.items.filter((t) => t.id !== id);
    this.save();
  }
}
