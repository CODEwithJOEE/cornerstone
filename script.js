var r = document.documentElement;
try {
  var t = localStorage.getItem("theme");
  if (t) r.dataset.theme = t;
} catch (e) {}
function toggle() {
  var d = r.dataset.theme
    ? r.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  r.dataset.theme = d ? "light" : "dark";
  try {
    localStorage.setItem("theme", r.dataset.theme);
  } catch (e) {}
}

// Hamburger menu
document.addEventListener("DOMContentLoaded", function () {
  var nav = document.querySelector("nav"),
    b = document.createElement("button");
  b.id = "menu";
  b.type = "button";
  b.textContent = "☰";
  b.setAttribute("aria-label", "Menu");
  b.setAttribute("aria-expanded", "false");
  function set(open) {
    nav.classList.toggle("open", open);
    b.textContent = open ? "✕" : "☰";
    b.setAttribute("aria-expanded", open);
  }
  b.onclick = function () {
    set(!nav.classList.contains("open"));
  };
  nav.appendChild(b);
  nav.classList.add("has-menu");
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) set(false);
  });
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") set(false);
  });
});
