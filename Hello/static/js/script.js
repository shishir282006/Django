const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const selectBtn = document.getElementById("selectBtn");
const fileName = document.getElementById("fileName");
const tableContainer = document.getElementById("tableContainer");

// Button click
selectBtn.addEventListener("click", () => {
  fileInput.click();
});

// File select
fileInput.addEventListener("change", () => {
  handleFile(fileInput.files[0]);
});

// Drag events
dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave", () => {
  dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  dropArea.classList.remove("dragover");
  handleFile(e.dataTransfer.files[0]);
});

// handleFile
function handleFile(file) {
  if (!file) return;

  const isCSV =
    file.type === "text/csv" ||
    file.name.toLowerCase().endsWith(".csv");

  if (!isCSV) {
    fileName.textContent = "❌ Only CSV files allowed";
    fileName.style.color = "red";
    return;
  }

  fileName.textContent = "✅ Selected: " + file.name;
  fileName.style.color = "#00ffcc";

  readCSV(file);
}

// CSV read
function readCSV(file) {
  const reader = new FileReader();

  reader.onload = function (e) {
    const text = e.target.result.trim();
    const rows = text.split("\n").map(row => row.split(","));
    createTable(rows);
  };

  reader.readAsText(file);
}

// Table create
function createTable(rows) {
  let table = "<table><thead><tr>";

  // Header
  rows[0].forEach(col => {
    table += `<th>${col}</th>`;
  });

  table += "</tr></thead><tbody>";

  // Body
  for (let i = 1; i < rows.length; i++) {
    table += "<tr>";
    rows[i].forEach(col => {
      table += `<td>${col}</td>`;
    });
    table += "</tr>";
  }

  table += "</tbody></table>";

  tableContainer.innerHTML = table;
}