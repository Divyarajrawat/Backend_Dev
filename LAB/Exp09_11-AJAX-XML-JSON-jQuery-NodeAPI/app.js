(function () {
  "use strict";

  const FALLBACK_XML = `<?xml version="1.0"?><students><student sap="5900101"><name>Aarav Sharma</name><track>Cloud &amp; Backend</track><cgpa>8.9</cgpa></student><student sap="5900102"><name>Meera Nair</name><track>Full Stack Dev</track><cgpa>9.2</cgpa></student></students>`;
  const FALLBACK_COURSES = [
    { code: "CSFS3008", title: "Backend Development", credits: 4, stack: "Node.js / FastAPI" },
    { code: "CSFS3012", title: "Distributed Databases", credits: 3, stack: "PostgreSQL / MongoDB" }
  ];

  function renderXmlTable(xmlString) {
    const doc = new DOMParser().parseFromString(xmlString, "application/xml");
    const students = Array.from(doc.querySelectorAll("student"));
    const rows = students
      .map(
        (s) => `<tr>
          <td>${s.getAttribute("sap")}</td>
          <td>${s.querySelector("name").textContent}</td>
          <td>${s.querySelector("track").textContent}</td>
          <td>${s.querySelector("cgpa").textContent}</td>
        </tr>`
      )
      .join("");
    document.getElementById("xml-output").innerHTML =
      `<table class="sp-table"><thead><tr><th>SAP</th><th>Name</th><th>Track</th><th>CGPA</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  document.getElementById("load-xml-btn").addEventListener("click", () => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "data/students.xml", true);
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300 && xhr.responseText) renderXmlTable(xhr.responseText);
      else renderXmlTable(FALLBACK_XML);
    };
    xhr.onerror = () => renderXmlTable(FALLBACK_XML);
    xhr.send();
  });

  document.getElementById("load-json-btn").addEventListener("click", async () => {
    const out = document.getElementById("json-output");
    try {
      const res = await fetch("data/courses.json");
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      out.textContent = "Fetched via native fetch():\n" + JSON.stringify(data, null, 2);
    } catch {
      out.textContent = "Offline/file:// fallback JSON:\n" + JSON.stringify(FALLBACK_COURSES, null, 2);
    }
  });

  document.getElementById("jquery-btn").addEventListener("click", () => {
    const out = document.getElementById("json-output");
    if (window.jQuery) {
      window.jQuery.getJSON("data/courses.json")
        .done((data) => {
          out.textContent = "Loaded via jQuery $.getJSON():\n" + JSON.stringify(data, null, 2);
        })
        .fail(() => {
          out.textContent = "jQuery fallback:\n" + JSON.stringify(FALLBACK_COURSES, null, 2);
        });
    } else {
      out.textContent = "jQuery CDN unavailable offline.\n" + JSON.stringify(FALLBACK_COURSES, null, 2);
    }
  });

  document.getElementById("api-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const out = document.getElementById("api-output");
    const payload = {
      name: document.getElementById("fb-name").value.trim(),
      message: document.getElementById("fb-msg").value.trim()
    };
    try {
      const res = await fetch("http://localhost:3009/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      out.textContent = "Live Node API Response (HTTP " + res.status + "):\n" + JSON.stringify(json, null, 2);
    } catch {
      out.textContent =
        "Node server not running on :3009. Simulated Express response:\n" +
        JSON.stringify({ received: true, ...payload, mode: "simulated" }, null, 2);
    }
  });
})();
