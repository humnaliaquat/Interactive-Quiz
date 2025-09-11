const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Check saved theme on page load
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark-mode");
  toggleBtn.innerHTML = `<i data-lucide="sun"></i>`;
} else {
  toggleBtn.innerHTML = `<i data-lucide="moon"></i>`;
}
lucide.createIcons();

// Toggle theme on button click
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.innerHTML = `<i data-lucide="sun"></i>`;
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.innerHTML = `<i data-lucide="moon"></i>`;
  }

  // re-render icons
  lucide.createIcons();
});
