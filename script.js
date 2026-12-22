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

// Book a call button
document.addEventListener("DOMContentLoaded", function () {
  function btn() {
    var a = document.createElement("a");
    a.className = "btn";
    a.href = "https://cal.com/cornerstone-webops/30min";
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Book a call";
    return a;
  }
  var h = document.querySelector(".hero .btn");
  if (h) h.before(btn(), " ");
});

// Embedded booking calendar (Contact page)
document.addEventListener("DOMContentLoaded", function () {
  var c = document.querySelector(".pg-contact");
  if (!c || document.getElementById("booking")) return;
  var f = document.createElement("iframe"),
    r = document.documentElement;
  function dark() {
    return r.dataset.theme
      ? r.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function load() {
    f.src =
      "https://cal.com/cornerstone-webops/30min?embed=true&theme=" +
      (dark() ? "dark" : "light");
  }
  f.id = "booking";
  f.title = "Book a 30 minute call";
  f.loading = "lazy";
  f.style.cssText =
    "display:block;width:100%;height:720px;border:0;margin-top:32px";
  load();
  c.after(f);
  new MutationObserver(load).observe(r, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
});
