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
    if (e.key === "Escape" && nav.classList.contains("open")) {
      set(false);
      b.focus();
    }
  });
  document.addEventListener("click", function (e) {
    if (!nav.contains(e.target)) set(false);
  });
});

// Embedded booking calendar (Contact page), using Cal.com's official embed
document.addEventListener("DOMContentLoaded", function () {
  var c = document.querySelector(".pg-contact");
  if (!c || document.getElementById("booking")) return;
  var box = document.createElement("div"),
    r = document.documentElement;
  box.id = "booking";
  box.style.cssText = "width:100%;min-height:500px";
  c.after(box);
  (function (C, A, L) {
    var p = function (a, ar) {
        a.q.push(ar);
      },
      d = C.document;
    C.Cal =
      C.Cal ||
      function () {
        var cal = C.Cal,
          ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement("script")).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          var api = function () {
              p(api, arguments);
            },
            n = ar[1];
          api.q = api.q || [];
          if (typeof n === "string") {
            cal.ns[n] = cal.ns[n] || api;
            p(cal.ns[n], ar);
            p(cal, ["initNamespace", n]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
  })(window, "https://app.cal.com/embed/embed.js", "init");
  function theme() {
    return (
      r.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    );
  }
  var ns = "booking1";
  function applyTheme() {
    Cal.ns[ns]("ui", {
      theme: theme(),
      layout: "month_view",
      cssVarsPerTheme: {
        light: { "cal-brand": "#1a2b3c" },
        dark: { "cal-brand": "#4fbdba" },
      },
    });
  }
  function render() {
    var el = document.createElement("div");
    el.id = ns;
    box.appendChild(el);
    Cal("init", ns, { origin: "https://app.cal.com" });
    Cal.ns[ns]("inline", {
      elementOrSelector: el,
      calLink: "cornerstone-webops/30min",
      config: {
        layout: "month_view",
        useSlotsViewOnSmallScreen: "true",
        theme: theme(),
      },
    });
    applyTheme();
  }
  var fb = document.createElement("p"),
    timer;
  fb.className = "cal-fallback";
  fb.hidden = true;
  fb.setAttribute("role", "status");
  fb.innerHTML =
    'The booking calendar did not load. <a href="https://cal.com/cornerstone-webops/30min" target="_blank" rel="noopener">Book on Cal.com</a> or email <a href="mailto:cornerstonewebops@gmail.com">cornerstonewebops@gmail.com</a>.';
  c.after(fb);
  function failed() {
    clearTimeout(timer);
    fb.hidden = false;
    box.hidden = true;
  }
  function ready() {
    clearTimeout(timer);
    fb.hidden = true;
    box.hidden = false;
  }
  render();
  var sc = document.querySelector(
    'script[src="https://app.cal.com/embed/embed.js"]',
  );
  if (sc) sc.addEventListener("error", failed);
  Cal.ns["booking1"]("on", { action: "linkReady", callback: ready });
  Cal.ns["booking1"]("on", { action: "linkFailed", callback: failed });
  timer = setTimeout(failed, 12000);
  matchMedia("(prefers-color-scheme: dark)").addEventListener(
    "change",
    function () {
      if (!r.dataset.theme) applyTheme();
    },
  );
  new MutationObserver(applyTheme).observe(r, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
});

// Close a dialog only on a real backdrop click
document.addEventListener("click", function (e) {
  var d = e.target;
  if (d.tagName !== "DIALOG" || !d.open) return;
  var b = d.getBoundingClientRect();
  if (
    e.clientX < b.left ||
    e.clientX > b.right ||
    e.clientY < b.top ||
    e.clientY > b.bottom
  )
    d.close();
});

// Theme switch semantics
document.addEventListener("DOMContentLoaded", function () {
  var s = document.getElementById("theme"),
    m = matchMedia("(prefers-color-scheme: dark)"),
    r = document.documentElement;
  if (!s) return;
  s.type = "button";
  s.setAttribute("role", "switch");
  s.setAttribute("aria-label", "Dark mode");
  function sync() {
    s.setAttribute(
      "aria-checked",
      r.dataset.theme ? r.dataset.theme === "dark" : m.matches,
    );
  }
  sync();
  m.addEventListener("change", sync);
  new MutationObserver(sync).observe(r, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
});

// Back to top button
document.addEventListener("DOMContentLoaded", function () {
  var b = document.createElement("button");
  b.id = "totop";
  b.type = "button";
  b.innerHTML =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
  b.setAttribute("aria-label", "Back to top");
  b.hidden = true;
  document.body.appendChild(b);

  function check() {
    var bottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 60;
    b.hidden = !(bottom && window.scrollY > 200);
  }
  addEventListener("scroll", check, { passive: true });
  addEventListener("resize", check);

  b.addEventListener("click", function () {
    var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  });
});
