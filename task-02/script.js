document.addEventListener("DOMContentLoaded", initializeTheme);
document.getElementById("themeToggle").addEventListener("click", toggleTheme);

function toggleTheme() {
  const htmlElement = document.documentElement;
  const currentTheme = htmlElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  htmlElement.setAttribute("data-theme", newTheme);
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.textContent =
    newTheme === "dark" ? "Светлая тема" : "Тёмная тема";
  localStorage.setItem("theme", newTheme);
}

function initializeTheme() {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  let initialTheme = "light";
  if (savedTheme) {
    initialTheme = savedTheme;
  } else if (prefersDark) {
    initialTheme = "dark";
  }

  document.documentElement.setAttribute("data-theme", initialTheme);
  const themeToggle = document.getElementById("themeToggle");

  themeToggle.textContent =
    initialTheme === "dark" ? "Светлая тема" : "Тёмная тема";
}
