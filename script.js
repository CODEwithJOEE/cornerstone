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
