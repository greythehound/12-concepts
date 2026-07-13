(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- self-check reveal ---- */
  document.querySelectorAll(".reveal").forEach(function (btn) {
    var ans = btn.parentElement.querySelector(".answer");
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      ans.hidden = open;
      btn.childNodes[btn.childNodes.length - 1].textContent = open ? " Reveal answer" : " Hide answer";
    });
  });

  /* ---- top progress bar ---- */
  var progress = document.getElementById("progress");
  var nowNum = document.getElementById("nowNum");
  var nowGroup = document.getElementById("nowGroup");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    progress.style.setProperty("--p", (p / 100).toFixed(4));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- build the rail ---- */
  var concepts = Array.prototype.slice.call(document.querySelectorAll(".concept"));
  var rail = document.getElementById("rail");
  concepts.forEach(function (sec) {
    var a = document.createElement("a");
    a.href = "#" + sec.id;
    a.innerHTML = '<span class="dot"></span><span class="n">' + sec.dataset.num + "</span>";
    a.dataset.target = sec.id;
    rail.appendChild(a);
  });
  var railLinks = {};
  rail.querySelectorAll("a").forEach(function (a) { railLinks[a.dataset.target] = a; });

  /* ---- track current concept ---- */
  var current = null;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var sec = e.target;
        if (current === sec.id) return;
        current = sec.id;
        nowNum.textContent = sec.dataset.num + " / 12";
        nowGroup.textContent = sec.dataset.group;
        Object.keys(railLinks).forEach(function (k) { railLinks[k].classList.remove("active"); });
        if (railLinks[sec.id]) railLinks[sec.id].classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  concepts.forEach(function (sec) { io.observe(sec); });

  /* ---- reveal-on-scroll (progressive; only when motion is allowed) ---- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.querySelectorAll(".card, .vibe, .checklist").forEach(function (el) {
      el.classList.add("reveal-init");
    });
    var revIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.remove("reveal-init");
          e.target.classList.add("reveal-in");
          revIO.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    document.querySelectorAll(".reveal-init").forEach(function (el) { revIO.observe(el); });
  }

  /* ---- checklist state + persistence ---- */
  var KEY = "aiConcepts.reviewPass.v1";
  var items = Array.prototype.slice.call(document.querySelectorAll(".ci"));
  var countEl = document.getElementById("clCount");
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { saved = {}; }

  function refreshCount() {
    var n = items.filter(function (it) { return it.classList.contains("done"); }).length;
    countEl.textContent = n + " / 12";
  }
  items.forEach(function (it) {
    if (saved[it.dataset.i]) it.classList.add("done");
    it.setAttribute("aria-pressed", it.classList.contains("done") ? "true" : "false");
    it.addEventListener("click", function () {
      it.classList.toggle("done");
      var done = it.classList.contains("done");
      it.setAttribute("aria-pressed", done ? "true" : "false");
      saved[it.dataset.i] = done;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
      refreshCount();
    });
  });
  refreshCount();
})();
