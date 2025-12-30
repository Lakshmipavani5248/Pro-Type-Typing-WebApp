const toggleBtn = document.getElementById("themeToggle");

function applyTheme(theme) {
  if (theme === "dark") document.body.classList.add("dark");
  else document.body.classList.remove("dark");
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

toggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

toggleBtn.onclick = () => {
  const current = document.body.classList.contains("dark") ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";

  localStorage.setItem("theme", next);
  applyTheme(next);
  toggleBtn.textContent = next === "dark" ? "☀️" : "🌙";
};