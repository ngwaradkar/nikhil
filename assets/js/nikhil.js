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
  // Project facts are taken word for word from the CV (assets/docs/Nikhil_Waradkar_Resume.pdf);
  // the Final Vehicle Summary line and the screen captions describe what each screenshot shows.
  var KSPG_TECH = ["Python", "Pandas", "Streamlit", "Plotly", "OpenPyXL", "Excel / CSV"];
  var KSPG_SUITE = "Part of the Digital Production Planning Suite: a three-tier architecture connecting monthly, weekly and shift-wise planning. Across the suite, ≈250–300 hours/year of planning effort saved (documented before/after study).";
  var datewise = shot("datewise_planning_main", 1920, 1586, "Datewise Production Planning",
    "The planning app's Weekly Plan and Monthly Plan modules (Weekly Plan shown): holidays / non-production days, line capacities for Arjun 1–12 and AutoLine, planning horizon, Excel template download and plan upload.");
  var GALLERIES = {
    monthly: {
      org: "KSPG Automotive India", name: "Monthly Production Planning Tool", shots: [datewise],
      summary: "Date-wise scheduling of 393+ part numbers across 13 production lines and 27 working days, with campaign visibility, KPIs and exportable plans.",
      result: { label: "Monthly plan preparation", before: "6–8 hrs", after: "60–90 min", gain: "~85% reduction" },
      suite: KSPG_SUITE, tech: KSPG_TECH
    },
    weekly: {
      org: "KSPG Automotive India", name: "Weekly Production Planning Tool", shots: [datewise],
      summary: "Digitised the PRH.F.46.00 weekly planning format for 80+ part numbers across 6 working days, with plan vs. actual, efficiency and downtime tracking.",
      result: { label: "Weekly plan preparation", before: "3–4 hrs", after: "45–60 min", gain: "~73% reduction" },
      suite: KSPG_SUITE, tech: KSPG_TECH
    },
    shift: {
      org: "KSPG Automotive India", name: "Shift-wise Production Planner",
      shots: [shot("shiftwise_planner_main", 1920, 1980, "Production Planner (1 Day)",
        "Waterfall logic for high-speed lines: cycle time per line (Arjun 1–12, AutoLine) in parts per minute, planning logic, plan upload by date, input template, and an Actuals Tracking Dashboard to compare performance vs. plan.")],
      summary: "Extended planning to shift level with dynamic targets, real-time efficiency, run-rate projection and shortfall carry-forward logic, with deviation tracking to support same-day recovery actions.",
      result: { label: "Deviation detection lag", before: "8–16 hrs", after: "4–8 hrs", gain: "~50% reduction" },
      suite: KSPG_SUITE, tech: KSPG_TECH
    },
    tml: {
      org: "Tata Motors, Pune", name: "TML PPC Digital Applications",
      summary: "Developed and automated PPC workflows supporting VIN clearance, FIFO allocation, shortage analysis, vehicle aging and rolling production planning.",
      apps: [
        { name: "Planner Dashboard", first: 0, last: 3,
          text: "Real-time VIN clearance, FIFO allocation, shortage tracking, quality-hold handling, Excel outputs and automated management reporting." },
        { name: "VIN Generation Plan", first: 4, last: 4,
          text: "3-day rolling production sequencing using vehicle float, WIP and variant constraints for TCF-1 and TCF-2." },
        { name: "Aging Report", first: 5, last: 5,
          text: "Automated BIW→Paint and Paint→PBS aging analysis with holiday-aware calculations and downloadable management reports." },
        { name: "Final Vehicle Summary", first: 6, last: 6,
          text: "Daily vehicle summary reports for TCF1 and TCF2 from the day's float reports." }
      ],
      award: "Excellence in Digital Transformation Using AI, 2026 – Tata Motors: recognised for automating PPC/SCM reporting and developing AI/data-driven planning and analytics workflows.",
      tech: ["Python", "Streamlit", "Excel outputs", "Telegram bot"],
      shots: [
        shot("vin_dashboard_main", 1920, 7420, "TCF1 & TCF2 VIN Generation PPC Dashboard",
          "File sync and upload, engine and EV component starting stocks, shop-wise production summary, model-wise production matrix, hourly line tracker, paint shop float, engine & battery requirement and missing-BOM check."),
        shot("vin_dashboard_shortage", 1920, 4047, "Cockpit & Wiring Shortage Reports",
          "Cockpit and wiring harness shortages against clearance after 6:30 AM, today's VIN, PBS float, float up to sealant and total float, with an alert when VIN generation exceeds clearance."),
        shot("vin_dashboard_float_search", 1920, 1749, "Total Float Details & Cab Search",
          "Search the paint shop float by BIW number, vehicle code, paint stage, shop / line and quality hold; each cab shows its status (ready for TCF, quality hold, blocked) and blocking reason."),
        shot("vin_dashboard_telegram", 1920, 2612, "Telegram Report Dispatcher",
          "Preview and send the TCF1 & TCF2 PPC report, Punch EV status and dropping vs. paint lifting reports to Telegram, on demand or automatically every 15 minutes."),
        shot("vin_production_plan_main", 1920, 7707, "TML VIN Generation & Production Plan",
          "3-day rolling plan for TCF-1 (Punch / Altroz) and TCF-2 (Harrier / Safari): 10 input files, daily targets and model limits (EV, CNG, TGDI), stage-wise float matching, and shortage remarks."),
        shot("paint_aging_main", 1920, 2860, "TML Paint Aging Report",
          "Holiday-aware aging by model and bucket for BIW→PT, PT→PBS and PBS, with hold cabs and Excel report downloads."),
        shot("float_reports_portal_main", 1920, 1430, "TCF Final Vehicle Summary Report",
          "Upload screen: today's 4 float reports (TCF1 / TCF2 created and inspection float) plus the last 2 days' reports for trend analysis.")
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
    els.about = el("button", { type: "button", "data-nw-about": "" }, "Project details");
    els.zoom = el("button", { type: "button", "data-nw-zoom": "", "aria-pressed": "false" }, "Actual size");
    els.close = el("button", { type: "button", "data-nw-close": "", class: "nw-lb-close", "aria-label": "Close screenshots" }, "Close ✕");
    [els.prev, els.next, els.about, els.zoom, els.close].forEach(function (b) { actions.appendChild(b); });
    bar.appendChild(meta);
    bar.appendChild(actions);

    els.stage = el("div", { class: "nw-lb-stage", "data-nw-stage": "", tabindex: "-1" });
    els.details = el("section", { class: "nw-lb-details", "data-nw-details": "", "aria-label": "Project details" });
    els.img = el("img", { "data-nw-main": "", decoding: "async", alt: "" });
    els.stage.appendChild(els.details);
    els.stage.appendChild(els.img);
    els.strip = el("div", { class: "nw-lb-strip", role: "tablist", "aria-label": "Screens" });

    lb.appendChild(bar);
    lb.appendChild(els.stage);
    lb.appendChild(els.strip);

    els.prev.addEventListener("click", function () { go(index - 1, true); });
    els.next.addEventListener("click", function () { go(index + 1, true); });
    els.about.addEventListener("click", function () { els.stage.scrollTop = 0; });
    els.zoom.addEventListener("click", toggleZoom);
    els.img.addEventListener("click", toggleZoom);
    els.close.addEventListener("click", close);
  }

  function renderDetails(g) {
    var d = els.details;
    d.textContent = "";
    var main = el("div", { class: "nw-lb-d-main" });
    main.appendChild(el("div", { class: "nw-lb-d-org" }, g.org));
    main.appendChild(el("h2", { class: "nw-lb-d-name" }, g.name));
    main.appendChild(el("p", { class: "nw-lb-d-summary" }, g.summary));
    if (g.apps) {
      var ul = el("ul", { class: "nw-lb-d-apps" });
      g.apps.forEach(function (a) {
        var li = el("li");
        var b = el("button", { type: "button" }, a.name);
        b.appendChild(el("span", {}, a.first === a.last ? "Screen " + (a.first + 1) : "Screens " + (a.first + 1) + "–" + (a.last + 1)));
        b.addEventListener("click", function () { go(a.first, true); });
        li.appendChild(b);
        li.appendChild(el("p", {}, a.text));
        ul.appendChild(li);
      });
      main.appendChild(ul);
    }
    if (g.suite) main.appendChild(el("p", { class: "nw-lb-d-note" }, g.suite));
    d.appendChild(main);

    var side = el("div", { class: "nw-lb-d-side" });
    if (g.result) {
      var r = el("div", { class: "nw-lb-d-result" });
      r.appendChild(el("p", { class: "nw-lb-d-label" }, "Result · " + g.result.label));
      r.appendChild(el("p", { class: "nw-lb-d-gain" }, g.result.gain));
      r.appendChild(el("p", { class: "nw-lb-d-ba" }, g.result.before + " → " + g.result.after));
      side.appendChild(r);
    }
    if (g.award) {
      var w = el("div", { class: "nw-lb-d-result" });
      w.appendChild(el("p", { class: "nw-lb-d-label" }, "Award"));
      w.appendChild(el("p", { class: "nw-lb-d-award" }, g.award));
      side.appendChild(w);
    }
    side.appendChild(el("p", { class: "nw-lb-d-label" }, "Built with"));
    var tl = el("ul", { class: "nw-lb-d-tech" });
    g.tech.forEach(function (t) { tl.appendChild(el("li", {}, t)); });
    side.appendChild(tl);
    d.appendChild(side);
  }

  function setZoom(on) {
    lb.classList.toggle("is-actual", on);
    els.zoom.setAttribute("aria-pressed", on ? "true" : "false");
    els.zoom.textContent = on ? "Fit to width" : "Actual size";
  }
  function toggleZoom() {
    setZoom(!lb.classList.contains("is-actual"));
  }

  function go(i, toShot) {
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
    els.stage.scrollTop = toShot ? els.img.offsetTop - 16 : 0;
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
        b.addEventListener("click", function () { go(k, true); });
        els.strip.appendChild(b);
      });
    }
    renderDetails(current);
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
    else if (e.key === "ArrowRight" && current.shots.length > 1) { e.preventDefault(); go(index + 1, true); }
    else if (e.key === "ArrowLeft" && current.shots.length > 1) { e.preventDefault(); go(index - 1, true); }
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
