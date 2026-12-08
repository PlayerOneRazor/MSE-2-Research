// Climate Dataset (1980 - 2025)
const climateRecords = [
  { year: "1980", co2: 339, temp: 0.42, sea: 115, note: "Early satellite monitoring era begins; a clear long-term warming trend emerges above natural variability." },
  { year: "1990", co2: 354, temp: 0.61, sea: 132, note: "The First IPCC Assessment Report is published, formally warning governments of human-driven climate change." },
  { year: "2000", co2: 370, temp: 0.72, sea: 154, note: "Accelerating ocean heat absorption is recorded alongside noticeable thinning of Arctic sea ice." },
  { year: "2010", co2: 390, temp: 0.96, sea: 180, note: "Marks the end of the warmest decade recorded up to 2010, with widespread retreat of mountain glaciers." },
  { year: "2015", co2: 401, temp: 1.10, sea: 197, note: "Global annual average CO2 crosses 400 ppm for the first time; nearly 200 nations adopt the Paris Agreement." },
  { year: "2020", co2: 414, temp: 1.25, sea: 212, note: "Ties for the warmest year on record at the time despite a brief pandemic-related dip in global emissions." },
  { year: "2023", co2: 421, temp: 1.45, sea: 221, note: "Unprecedented surge in global ocean surface temperatures and record-low Antarctic sea ice extent." },
  { year: "2024", co2: 423, temp: 1.52, sea: 225, note: "First calendar year in which global mean temperature temporarily exceeds +1.5 °C above the pre-industrial baseline." },
  { year: "2025", co2: 425, temp: 1.42, sea: 228, note: "Continued record-high greenhouse gas concentrations, severe global glacier mass loss, and persistent marine heatwaves." }
];

// Persist Dark Mode across all 4 pages
function initTheme() {
  const saved = localStorage.getItem("atlas-theme");
  if (saved === "dark") {
    document.body.classList.add("dark-mode");
  }
  updateThemeButton();
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("atlas-theme", isDark ? "dark" : "light");
  updateThemeButton();
}

function updateThemeButton() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const isDark = document.body.classList.contains("dark-mode");
  btn.textContent = isDark ? "Light Edition" : "Dark Edition";
}

// Interactive Data Explorer (runs on data.html)
function initDataExplorer() {
  const selectEl = document.getElementById("yearSelect");
  const sliderEl = document.getElementById("yearSlider");
  const tbodyEl = document.getElementById("climateTableBody");
  if (!selectEl || !sliderEl || !tbodyEl) return;

  climateRecords.forEach((rec, index) => {
    const opt = document.createElement("option");
    opt.value = index;
    opt.textContent = rec.year;
    selectEl.appendChild(opt);

    const tr = document.createElement("tr");
    tr.dataset.index = index;
    tr.innerHTML = `
      <td><strong>${rec.year}</strong></td>
      <td>${rec.co2} ppm</td>
      <td>+${rec.temp.toFixed(2)} °C</td>
      <td>+${rec.sea} mm</td>
      <td>${rec.note}</td>
    `;
    tr.addEventListener("click", () => selectRecord(index));
    tbodyEl.appendChild(tr);
  });

  sliderEl.max = climateRecords.length - 1;
  selectEl.addEventListener("change", (e) => selectRecord(Number(e.target.value)));
  sliderEl.addEventListener("input", (e) => selectRecord(Number(e.target.value)));

  // Default to 2025 (last record)
  selectRecord(climateRecords.length - 1);
}

function selectRecord(index) {
  const rec = climateRecords[index];
  document.getElementById("yearSelect").value = index;
  document.getElementById("yearSlider").value = index;

  document.getElementById("outCo2").textContent = `${rec.co2} ppm`;
  document.getElementById("outTemp").textContent = `+${rec.temp.toFixed(2)} °C`;
  document.getElementById("outSea").textContent = `+${rec.sea} mm`;
  document.getElementById("outNote").textContent = rec.note;

  // Progress bar widths relative to benchmark thresholds
  document.getElementById("barCo2").style.width = `${Math.min(100, ((rec.co2 - 280) / 170) * 100)}%`;
  document.getElementById("barTemp").style.width = `${Math.min(100, (rec.temp / 2.0) * 100)}%`;
  document.getElementById("barSea").style.width = `${Math.min(100, (rec.sea / 260) * 100)}%`;

  document.querySelectorAll("#climateTableBody tr").forEach((row) => {
    row.classList.toggle("selected-row", Number(row.dataset.index) === index);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initDataExplorer();
});
