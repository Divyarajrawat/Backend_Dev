(function () {
  "use strict";

  let books = [
    { id: 1, title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", category: "Databases", available: true },
    { id: 2, title: "Node.js Design Patterns", author: "Mario Casciaro", category: "APIs", available: true },
    { id: 3, title: "Docker Deep Dive", author: "Nigel Poulton", category: "DevOps", available: false }
  ];
  let nextId = 4;

  const tbody = document.getElementById("book-tbody");
  const out = document.getElementById("pipeline-out");

  function renderTable(list) {
    tbody.innerHTML = list
      .map(
        ({ id, title, author, category, available }) => `
        <tr>
          <td>#${id}</td>
          <td><strong>${title}</strong></td>
          <td>${author}</td>
          <td>${category}</td>
          <td><span class="status-pill ${available ? "status-ok" : "status-out"}">${available ? "Available" : "Checked Out"}</span></td>
          <td><button type="button" class="sp-btn" data-toggle="${id}">Toggle</button></td>
        </tr>`
      )
      .join("");
  }

  tbody.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.toggle);
    if (!id) return;
    books = books.map((b) => (b.id === id ? { ...b, available: !b.available } : b));
    renderTable(books);
  });

  document.getElementById("book-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("book-title").value.trim();
    const author = document.getElementById("book-author").value.trim();
    const category = document.getElementById("book-cat").value;
    books = [...books, { id: nextId++, title, author, category, available: true }];
    e.target.reset();
    renderTable(books);
    out.textContent = `Added "${title}" using immutable array spread [...books, newBook].`;
  });

  document.querySelectorAll("[data-op]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const op = btn.dataset.op;
      if (op === "all") {
        renderTable(books);
        out.textContent = "books.map(b => b.title):\n" + JSON.stringify(books.map((b) => b.title), null, 2);
      } else if (op === "available") {
        const filtered = books.filter((b) => b.available);
        renderTable(filtered);
        out.textContent = `books.filter(b => b.available) -> ${filtered.length} book(s).`;
      } else if (op === "stats") {
        const counts = books.reduce((acc, b) => {
          acc[b.category] = (acc[b.category] || 0) + 1;
          return acc;
        }, {});
        out.textContent = "books.reduce(categoryCount):\n" + JSON.stringify(counts, null, 2);
      } else if (op === "sort") {
        const sorted = [...books].sort((a, b) => a.title.localeCompare(b.title));
        renderTable(sorted);
        out.textContent = "Sorted alphabetically using [...books].sort((a, b) => a.title.localeCompare(b.title)).";
      }
    });
  });

  // Closure factory demonstration
  function createCounter(step) {
    let count = 0;
    return function () {
      count += step;
      return count;
    };
  }
  const incByTwo = createCounter(2);
  document.getElementById("closure-inc").addEventListener("click", () => {
    document.getElementById("closure-val").textContent = `Count: ${incByTwo()}`;
  });

  renderTable(books);
})();
