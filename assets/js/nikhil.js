// Anchor links that work with GSAP ScrollSmoother, plus the mailto contact form.
(function () {
  function smoother() {
    return window.ScrollSmoother && ScrollSmoother.get ? ScrollSmoother.get() : null;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    document.querySelectorAll(".tw-offcanvas-2-close-btn").forEach(function (b) {
      if (document.body.classList.contains("tw-offcanvas-2-opened") || document.querySelector(".tw-offcanvas-2-area.opened")) b.click();
    });
    var s = smoother();
    if (id === "#top") { s ? s.scrollTo(0, true) : window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (s) s.scrollTo(target, true, "top 90px");
    else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
  });

  var form = document.getElementById("nw-contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim(), company = form.company.value.trim(), msg = form.message.value.trim();
      if (!name || !msg) { (name ? form.message : form.name).focus(); return; }
      var subject = "Portfolio enquiry from " + name + (company ? " (" + company + ")" : "");
      var body = msg + "\n\n— " + name + (company ? ", " + company : "");
      window.location.href = "mailto:ngwaradkar@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }
})();

// Project screenshot galleries. Each project's title, arrow and image open its
// screens full-width in a scrollable viewer so tall dashboards stay readable.
(function () {
  var DIR = "assets/images/screens/";
  function shot(file, w, h, title, caption) {
    return { file: file, w: w, h: h, title: title, caption: caption };
  }
  var datewise = shot("datewise_planning_main", 1920, 1738, "Datewise Production Planning",
    "Planning app with Weekly Plan and Monthly Plan modules: line capacities for Arjun 1–12 and AutoLine, holiday calendar, plan horizon and Excel template upload.");
  var GALLERIES = {
    monthly: { org: "KSPG Automotive", name: "Monthly Production Planning Tool", shots: [datewise] },
    weekly: {
      org: "KSPG Automotive", name: "Weekly Production Planning Tool",
      shots: [shot("datewise_planning_main", 1920, 1738, "Weekly Planning",
        "Weekly plan setup: start date and week, 6-working-day planning horizon, line capacities (units/day) and upload of the filled weekly plan.")]
    },
    shift: {
      org: "KSPG Automotive", name: "Shift-wise Production Planner",
      shots: [shot("shiftwise_planner_main", 1920, 1980, "Production Planner (1 Day)",
        "Waterfall logic for high-speed lines: cycle time per line in parts per minute, planning logic reference, plan upload and plan date.")]
    },
    tml: {
      org: "Tata Motors", name: "TML PPC Digital Applications",
      shots: [
        shot("vin_dashboard_main", 1920, 7420, "TCF1 & TCF2 VIN Generation PPC Dashboard",
          "Data sync and upload, ICE engine starting stocks, loaded file status, plant production summary, model-wise matrix and hourly drop tracking."),
        shot("vin_dashboard_shortage", 1920, 4047, "Cockpit & Wiring Shortage Reports",
          "Cockpit and wiring harness shortages against PBS, Sealant and total float, with shift clearance alerts."),
        shot("vin_dashboard_float_search", 1920, 1749, "Total Float Details & Cab Search",
          "Search across the plant float by VIN, vehicle code, stage and shop, with quality hold and blocking reasons."),
        shot("vin_dashboard_telegram", 1920, 2612, "Telegram Report Dispatcher",
          "Shift production and shortage summaries sent automatically to Telegram every 15 minutes."),
        shot("vin_production_plan_main", 1920, 7707, "3-Day Rolling VIN Generation Plan",
          "Multi-day rolling plan for TCF-1 (Punch / EV) and TCF-2 (Harrier / Safari): 10-file upload, stage-wise float matching and shift targets."),
        shot("paint_aging_main", 1920, 2860, "TML Paint Aging Report",
          "Holiday-aware WIP aging: BIW→PT, PT→PBS, PBS and hold cabs, with Excel report downloads."),
        shot("float_reports_portal_main", 1920, 1430, "TCF Float Vehicle Summary Report",
          "Upload today's float reports and the last 3 days' reports to generate the TCF float vehicle summary.")
      ]
    }
  };

  var lb = null, els = {}, current = null, index = 0, trigger = null;

  function smoother() {
    return window.ScrollSmoother && ScrollSmoother.get ? ScrollSmoother.get() : null;
  }

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }

  function build() {
    lb = el("div", { class: "nw-lb", "data-nw-lightbox": "", role: "dialog", "aria-modal": "true" });
    var bar = el("div", { class: "nw-lb-bar" });
    var meta = el("div", { class: "nw-lb-meta" });
    els.project = el("p", { class: "nw-lb-project" });
    var line = el("p", { class: "nw-lb-title" });
    els.count = el("span", { class: "nw-lb-count", "data-nw-count": "" });
    els.title = el("strong");
    line.appendChild(els.count);
    line.appendChild(els.title);
    els.caption = el("p", { class: "nw-lb-caption" });
    meta.appendChild(els.project);
    meta.appendChild(line);
    meta.appendChild(els.caption);

    var actions = el("div", { class: "nw-lb-actions" });
    els.prev = el("button", { type: "button", "data-nw-prev": "", "aria-label": "Previous screen" }, "←");
    els.next = el("button", { type: "button", "data-nw-next": "", "aria-label": "Next screen" }, "→");
    els.zoom = el("button", { type: "button", "data-nw-zoom": "", "aria-pressed": "false" }, "Actual size");
    els.close = el("button", { type: "button", "data-nw-close": "", class: "nw-lb-close", "aria-label": "Close screenshots" }, "Close ✕");
    [els.prev, els.next, els.zoom, els.close].forEach(function (b) { actions.appendChild(b); });
    bar.appendChild(meta);
    bar.appendChild(actions);

    els.stage = el("div", { class: "nw-lb-stage", "data-nw-stage": "", tabindex: "-1" });
    els.img = el("img", { "data-nw-main": "", decoding: "async", alt: "" });
    els.stage.appendChild(els.img);
    els.strip = el("div", { class: "nw-lb-strip", role: "tablist", "aria-label": "Screens" });

    lb.appendChild(bar);
    lb.appendChild(els.stage);
    lb.appendChild(els.strip);

    els.prev.addEventListener("click", function () { go(index - 1); });
    els.next.addEventListener("click", function () { go(index + 1); });
    els.zoom.addEventListener("click", toggleZoom);
    els.img.addEventListener("click", toggleZoom);
    els.close.addEventListener("click", close);
  }

  function setZoom(on) {
    lb.classList.toggle("is-actual", on);
    els.zoom.setAttribute("aria-pressed", on ? "true" : "false");
    els.zoom.textContent = on ? "Fit to width" : "Actual size";
  }
  function toggleZoom() {
    setZoom(!lb.classList.contains("is-actual"));
  }

  function go(i) {
    var n = current.shots.length;
    index = (i + n) % n;
    var s = current.shots[index];
    lb.classList.add("is-loading");
    els.img.onload = function () { lb.classList.remove("is-loading"); };
    els.img.setAttribute("width", s.w);
    els.img.setAttribute("height", s.h);
    els.img.alt = current.name + " – " + s.title;
    els.img.src = DIR + s.file + ".webp";
    els.count.textContent = (index + 1) + " / " + n;
    els.title.textContent = s.title;
    els.caption.textContent = s.caption;
    els.stage.scrollTop = 0;
    els.stage.scrollLeft = 0;
    Array.prototype.forEach.call(els.strip.children, function (b, k) {
      b.setAttribute("aria-selected", k === index ? "true" : "false");
    });
    // warm the next screen so arrowing through feels instant
    if (n > 1) new Image().src = DIR + current.shots[(index + 1) % n].file + ".webp";
  }

  function open(id, from) {
    current = GALLERIES[id];
    if (!current) return;
    if (!lb) build();
    trigger = from;
    var multi = current.shots.length > 1;
    lb.classList.toggle("is-single", !multi);
    lb.setAttribute("aria-label", current.name + " screenshots");
    els.project.textContent = current.org + " · " + current.name;
    els.strip.textContent = "";
    if (multi) {
      current.shots.forEach(function (s, k) {
        var b = el("button", { type: "button", role: "tab", "aria-label": s.title, title: s.title });
        var t = el("img", { src: DIR + "thumb-" + s.file + ".jpg", alt: "", loading: "lazy", width: "160", height: "92" });
        b.appendChild(t);
        b.addEventListener("click", function () { go(k); });
        els.strip.appendChild(b);
      });
    }
    setZoom(false);
    document.body.appendChild(lb);
    document.documentElement.classList.add("nw-lb-open");
    var s = smoother();
    if (s) s.paused(true);
    go(0);
    els.close.focus({ preventScroll: true });
    document.addEventListener("keydown", onKey, true);
  }

  function close() {
    if (!lb || !lb.parentNode) return;
    document.removeEventListener("keydown", onKey, true);
    lb.parentNode.removeChild(lb);
    document.documentElement.classList.remove("nw-lb-open");
    var s = smoother();
    if (s) s.paused(false);
    if (trigger) quietFocus(trigger);
  }

  // Return keyboard focus to the link that opened the gallery without letting
  // ScrollSmoother react to the focus event and jump the page to that link.
  function quietFocus(target) {
    function stop(e) { e.stopImmediatePropagation(); }
    window.addEventListener("focusin", stop, true);
    window.addEventListener("focus", stop, true);
    target.focus({ preventScroll: true });
    window.removeEventListener("focusin", stop, true);
    window.removeEventListener("focus", stop, true);
  }

  function onKey(e) {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowRight" && current.shots.length > 1) { e.preventDefault(); go(index + 1); }
    else if (e.key === "ArrowLeft" && current.shots.length > 1) { e.preventDefault(); go(index - 1); }
  }

  // Capture phase so template handlers on these links never see the click.
  // A click anywhere on a project card (not on another link) opens its gallery too.
  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    var a = e.target.closest("a[data-nw-gallery]");
    if (!a) {
      var card = e.target.closest(".portfolio-three-item");
      if (!card || e.target.closest("a, button")) return;
      a = card.querySelector(".portfolio-three-thumb a[data-nw-gallery]");
      if (!a) return;
    }
    e.preventDefault();
    e.stopPropagation();
    open(a.getAttribute("data-nw-gallery"), a);
  }, true);
})();
