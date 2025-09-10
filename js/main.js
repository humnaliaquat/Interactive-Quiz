lucide.createIcons();

const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Change icon dynamically
  const icon = toggleBtn.querySelector("i");
  icon.setAttribute(
    "data-lucide",
    body.classList.contains("dark-mode") ? "sun" : "moon"
  );

  // Re-render lucide icons after changing data-lucide
  lucide.createIcons();
});
