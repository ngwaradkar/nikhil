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

// Project viewer. The header "Projects" button opens an overview of every project;
// each project (from a tab, the overview or a card on the page) opens its details
// and screenshots full width, so tall dashboards stay readable.
(function () {
  var DIR = "assets/images/screens/";
  function shot(file, w, h, title, caption) {
    return { file: file, w: w, h: h, title: title, caption: caption };
  }
  // Project facts are taken word for word from the CV (assets/docs/Nikhil_Waradkar_Resume.pdf);
  // the screen names and captions describe what each screenshot shows.
  var KSPG_TECH = ["Python", "Pandas", "Streamlit", "Plotly", "OpenPyXL", "Excel / CSV"];
  var KSPG_SUITE = "Part of the Digital Production Planning Suite: a three-tier architecture connecting monthly, weekly and shift-wise planning. Across the suite, ≈250–300 hours/year of planning effort saved (documented before/after study).";
  var TML_TECH = ["Python", "Streamlit", "Excel outputs"];
  var TML_AWARD = "Excellence in Digital Transformation Using AI, 2026 – Tata Motors: recognised for automating PPC/SCM reporting and developing AI/data-driven planning and analytics workflows.";

  var PROJECTS = [
    {
      id: "planning", org: "KSPG Automotive India", name: "Monthly & Weekly Production Planning Tool", tab: "Monthly & Weekly Planning",
      summary: "One date-wise planning app with a Monthly Plan and a Weekly Plan module.",
      apps: [
        { name: "Monthly Plan", text: "Date-wise scheduling of 393+ part numbers across 13 production lines and 27 working days, with campaign visibility, KPIs and exportable plans." },
        { name: "Weekly Plan", text: "Digitised the PRH.F.46.00 weekly planning format for 80+ part numbers across 6 working days, with plan vs. actual, efficiency and downtime tracking." }
      ],
      results: [
        { label: "Monthly plan preparation", before: "6–8 hrs", after: "60–90 min", gain: "~85% reduction" },
        { label: "Weekly plan preparation", before: "3–4 hrs", after: "45–60 min", gain: "~73% reduction" }
      ],
      note: KSPG_SUITE, tech: KSPG_TECH,
      shots: [shot("datewise_planning_main", 1920, 1586, "Datewise Production Planning",
        "Weekly Plan module shown (Monthly Plan is the other option in Select Module): holidays / non-production days, line capacities for Arjun 1–12 and AutoLine, planning horizon, Excel template download and plan upload.")]
    },
    {
      id: "shift", org: "KSPG Automotive India", name: "Shift-wise Production Planner", tab: "Shift-wise Planner",
      summary: "Extended planning to shift level with dynamic targets, real-time efficiency, run-rate projection and shortfall carry-forward logic, with deviation tracking to support same-day recovery actions.",
      results: [{ label: "Deviation detection lag", before: "8–16 hrs", after: "4–8 hrs", gain: "~50% reduction" }],
      note: KSPG_SUITE, tech: KSPG_TECH,
      shots: [shot("shiftwise_planner_main", 1920, 1980, "Production Planner (1 Day)",
        "Waterfall logic for high-speed lines: cycle time per line (Arjun 1–12, AutoLine) in parts per minute, planning logic, plan upload by date, input template, and an Actuals Tracking Dashboard to compare performance vs. plan.")]
    },
    {
      id: "tml", org: "Tata Motors, Pune", name: "TML Planner Dashboard", tab: "TML Planner Dashboard",
      summary: "Real-time VIN clearance, FIFO allocation, shortage tracking, quality-hold handling, Excel outputs and automated management reporting.",
      screens: ["VIN Generation PPC Dashboard", "Shortage Reports", "Float Details & Cab Search", "Telegram Report Dispatcher", "Final Vehicle Summary"],
      award: TML_AWARD, tech: TML_TECH.concat(["Telegram bot"]),
      shots: [
        shot("vin_dashboard_main", 1920, 7420, "TCF1 & TCF2 VIN Generation PPC Dashboard",
          "File sync and upload, engine and EV component starting stocks, shop-wise production summary, model-wise production matrix, hourly line tracker, paint shop float, engine & battery requirement and missing-BOM check."),
        shot("vin_dashboard_shortage", 1920, 4047, "Cockpit & Wiring Shortage Reports",
          "Cockpit and wiring harness shortages against clearance after 6:30 AM, today's VIN, PBS float, float up to sealant and total float, with an alert when VIN generation exceeds clearance."),
        shot("vin_dashboard_float_search", 1920, 1749, "Total Float Details & Cab Search",
          "Search the paint shop float by BIW number, vehicle code, paint stage, shop / line and quality hold; each cab shows its status (ready for TCF, quality hold, blocked) and blocking reason."),
        shot("vin_dashboard_telegram", 1920, 2612, "Telegram Report Dispatcher",
          "Preview and send the TCF1 & TCF2 PPC report, Punch EV status and dropping vs. paint lifting reports to Telegram, on demand or automatically every 15 minutes."),
        shot("float_reports_portal_main", 1920, 1430, "TCF Final Vehicle Summary Report",
          "Upload screen: today's 4 float reports (TCF1 / TCF2 created and inspection float) plus the last 2 days' reports for trend analysis.")
      ]
    },
    {
      id: "vinplan", org: "Tata Motors, Pune", name: "TML VIN Generation Plan", tab: "TML VIN Generation Plan",
      summary: "3-day rolling production sequencing using vehicle float, WIP and variant constraints for TCF-1 and TCF-2.",
      award: TML_AWARD, tech: TML_TECH,
      shots: [shot("vin_production_plan_main", 1920, 7707, "TML VIN Generation & Production Plan",
        "3-day rolling plan for TCF-1 (Punch / Altroz) and TCF-2 (Harrier / Safari): 10 input files, daily targets and model limits (EV, CNG, TGDI), stage-wise float matching, and shortage remarks.")]
    },
    {
      id: "aging", org: "Tata Motors, Pune", name: "TML Paint Aging Report", tab: "TML Paint Aging Report",
      summary: "Automated BIW→Paint and Paint→PBS aging analysis with holiday-aware calculations and downloadable management reports.",
      award: TML_AWARD, tech: TML_TECH,
      shots: [shot("paint_aging_main", 1920, 2860, "TML Paint Aging Report",
        "Holiday-aware aging by model and bucket for BIW→PT, PT→PBS and PBS, with hold cabs and Excel report downloads.")]
    }
  ];
  var BY_ID = {};
  PROJECTS.forEach(function (p, k) { p.n = k + 1; BY_ID[p.id] = p; });
  var COVER = { planning: "datewise_planning_main", shift: "shiftwise_planner_main", tml: "vin_dashboard_main",
    vinplan: "vin_production_plan_main", aging: "paint_aging_main" };
  function num(n) { return (n < 10 ? "0" : "") + n; }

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
    lb = el("div", { class: "nw-lb", "data-nw-lightbox": "", role: "dialog", "aria-modal": "true", "aria-label": "Projects" });

    // Project tabs: always on top, so projects can be shown one after another.
    var top = el("div", { class: "nw-lb-top" });
    els.home = el("button", { type: "button", class: "nw-lb-home", "data-nw-home": "", "aria-label": "All projects" }, "All");
    els.home.appendChild(el("span", { class: "nw-lb-home-t" }, "\u00a0projects"));
    els.tabs = el("div", { class: "nw-lb-tabs", role: "tablist", "aria-label": "Projects", "data-nw-tabs": "" });
    PROJECTS.forEach(function (p) {
      var t = el("button", { type: "button", role: "tab", "data-nw-tab": p.id, "aria-selected": "false", "aria-label": num(p.n) + " " + p.name, title: p.name });
      t.appendChild(el("span", { class: "nw-lb-tab-n" }, num(p.n)));
      t.appendChild(el("span", { class: "nw-lb-tab-t" }, p.tab));
      t.addEventListener("click", function () { show(p.id); });
      els.tabs.appendChild(t);
    });
    els.close = el("button", { type: "button", "data-nw-close": "", class: "nw-lb-close", "aria-label": "Close projects" }, "Close ✕");
    top.appendChild(els.home);
    top.appendChild(els.tabs);
    top.appendChild(els.close);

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
    [els.prev, els.next, els.about, els.zoom].forEach(function (b) { actions.appendChild(b); });
    bar.appendChild(meta);
    bar.appendChild(actions);

    els.stage = el("div", { class: "nw-lb-stage", "data-nw-stage": "", tabindex: "-1" });
    els.picker = el("div", { class: "nw-lb-picker", "data-nw-picker": "" });
    els.picker.appendChild(el("h2", { class: "nw-lb-picker-title" }, "Projects"));
    els.picker.appendChild(el("p", { class: "nw-lb-picker-sub" }, "Choose a project to open its details and screenshots. The tabs above switch between projects."));
    var grid = el("div", { class: "nw-lb-picker-grid" });
    PROJECTS.forEach(function (p) {
      var b = el("button", { type: "button", class: "nw-lb-tile", "data-nw-open": p.id });
      var img = el("img", { src: DIR + "card-" + COVER[p.id] + ".jpg", alt: "", width: "1530", height: "880", loading: "lazy" });
      b.appendChild(img);
      var body = el("span", { class: "nw-lb-tile-body" });
      body.appendChild(el("span", { class: "nw-lb-tile-org" }, num(p.n) + " · " + p.org));
      body.appendChild(el("span", { class: "nw-lb-tile-name" }, p.name));
      body.appendChild(el("span", { class: "nw-lb-tile-desc" }, p.summary));
      body.appendChild(el("span", { class: "nw-lb-tile-count" }, p.shots.length + (p.shots.length > 1 ? " screens" : " screen") + " →"));
      b.appendChild(body);
      b.addEventListener("click", function () { show(p.id); });
      grid.appendChild(b);
    });
    els.picker.appendChild(grid);
    els.details = el("section", { class: "nw-lb-details", "data-nw-details": "", "aria-label": "Project details" });
    els.img = el("img", { "data-nw-main": "", decoding: "async", alt: "" });
    els.stage.appendChild(els.picker);
    els.stage.appendChild(els.details);
    els.stage.appendChild(els.img);
    els.strip = el("div", { class: "nw-lb-strip", role: "tablist", "aria-label": "Screens" });

    lb.appendChild(top);
    lb.appendChild(bar);
    lb.appendChild(els.stage);
    lb.appendChild(els.strip);

    els.home.addEventListener("click", showPicker);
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
    main.appendChild(el("div", { class: "nw-lb-d-org" }, num(g.n) + " · " + g.org));
    main.appendChild(el("h2", { class: "nw-lb-d-name" }, g.name));
    main.appendChild(el("p", { class: "nw-lb-d-summary" }, g.summary));
    if (g.apps) {
      var ul = el("ul", { class: "nw-lb-d-apps" });
      g.apps.forEach(function (a) {
        var li = el("li");
        li.appendChild(el("strong", { class: "nw-lb-d-app" }, a.name));
        li.appendChild(el("p", {}, a.text));
        ul.appendChild(li);
      });
      main.appendChild(ul);
    }
    if (g.screens) {
      main.appendChild(el("p", { class: "nw-lb-d-label nw-lb-d-jump-label" }, "Screens in this app"));
      var row = el("div", { class: "nw-lb-d-jump" });
      g.screens.forEach(function (name, k) {
        var b = el("button", { type: "button" });
        b.appendChild(el("span", {}, String(k + 1)));
        b.appendChild(document.createTextNode(name));
        b.addEventListener("click", function () { go(k, true); });
        row.appendChild(b);
      });
      main.appendChild(row);
    }
    if (g.note) main.appendChild(el("p", { class: "nw-lb-d-note" }, g.note));
    d.appendChild(main);

    var side = el("div", { class: "nw-lb-d-side" });
    (g.results || []).forEach(function (res) {
      var r = el("div", { class: "nw-lb-d-result" });
      r.appendChild(el("p", { class: "nw-lb-d-label" }, "Result · " + res.label));
      r.appendChild(el("p", { class: "nw-lb-d-gain" }, res.gain));
      r.appendChild(el("p", { class: "nw-lb-d-ba" }, res.before + " → " + res.after));
      side.appendChild(r);
    });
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

  function selectTab(id) {
    Array.prototype.forEach.call(els.tabs.children, function (t) {
      var on = t.getAttribute("data-nw-tab") === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      if (on && t.scrollIntoView) {
        var box = els.tabs.getBoundingClientRect(), r = t.getBoundingClientRect();
        if (r.left < box.left || r.right > box.right) els.tabs.scrollLeft += r.left - box.left - 12;
      }
    });
    els.home.setAttribute("aria-pressed", id ? "false" : "true");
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

  // Show one project: its details, then its first screenshot.
  function show(id) {
    current = BY_ID[id];
    if (!current) return;
    var multi = current.shots.length > 1;
    lb.classList.remove("is-picker");
    lb.classList.toggle("is-single", !multi);
    els.project.textContent = num(current.n) + " · " + current.org + " · " + current.name;
    els.strip.textContent = "";
    if (multi) {
      current.shots.forEach(function (s, k) {
        var b = el("button", { type: "button", role: "tab", "aria-label": s.title, title: s.title });
        b.appendChild(el("img", { src: DIR + "thumb-" + s.file + ".jpg", alt: "", loading: "lazy", width: "160", height: "92" }));
        b.addEventListener("click", function () { go(k, true); });
        els.strip.appendChild(b);
      });
    }
    renderDetails(current);
    setZoom(false);
    selectTab(id);
    go(0);
    setHash("#project-" + id);
  }

  function showPicker() {
    current = null;
    lb.classList.add("is-picker");
    lb.classList.remove("is-single");
    els.strip.textContent = "";
    els.img.removeAttribute("src");
    setZoom(false);
    selectTab(null);
    els.stage.scrollTop = 0;
    setHash("#all-projects");
  }

  // Each project has its own address (#project-<id>) so it can be shared and
  // survives a refresh. replaceState keeps Back from stepping through tabs.
  function setHash(h) {
    try { history.replaceState(null, "", h || location.pathname + location.search); } catch (e) {}
  }
  function fromHash() {
    var h = location.hash;
    if (h === "#all-projects") return { open: true, id: null };
    var m = /^#project-([a-z]+)$/.exec(h);
    if (m && BY_ID[m[1]]) return { open: true, id: m[1] };
    return null;
  }

  // While the viewer is open, everything behind it is inert: Tab and
  // Shift+Tab stay inside the dialog and screen readers ignore the page.
  function setBackgroundInert(on) {
    Array.prototype.forEach.call(document.body.children, function (n) {
      if (n === lb || n.tagName === "SCRIPT") return;
      if (on) { if (!n.inert) { n.inert = true; n.setAttribute("data-nw-inert", ""); } }
      else if (n.hasAttribute("data-nw-inert")) { n.inert = false; n.removeAttribute("data-nw-inert"); }
    });
  }

  function openViewer(id, from) {
    if (!lb) build();
    trigger = from;
    if (!lb.parentNode) {
      document.body.appendChild(lb);
      document.documentElement.classList.add("nw-lb-open");
      var s = smoother();
      if (s) s.paused(true);
      document.addEventListener("keydown", onKey, true);
      setBackgroundInert(true);
    }
    if (id) show(id); else showPicker();
    els.close.focus({ preventScroll: true });
  }

  function close() {
    if (!lb || !lb.parentNode) return;
    document.removeEventListener("keydown", onKey, true);
    lb.parentNode.removeChild(lb);
    setBackgroundInert(false);
    setHash("");
    document.documentElement.classList.remove("nw-lb-open");
    var s = smoother();
    if (s) s.paused(false);
    if (trigger) quietFocus(trigger);
  }

  // Return keyboard focus to the link that opened the viewer without letting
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
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "Tab" && lb) {
      // Fallback for browsers without inert support: wrap focus inside the dialog.
      var f = lb.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
      f = Array.prototype.filter.call(f, function (x) { return x.offsetParent !== null; });
      if (f.length) {
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!lb.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    if (!current) return;
    if (e.key === "ArrowRight" && current.shots.length > 1) { e.preventDefault(); go(index + 1, true); }
    else if (e.key === "ArrowLeft" && current.shots.length > 1) { e.preventDefault(); go(index - 1, true); }
  }

  // Capture phase so template handlers on these links never see the click.
  // A click anywhere on a project card (not on another link) opens it too.
  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    var btn = e.target.closest("[data-nw-projects]");
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      openViewer(null, btn);
      return;
    }
    var a = e.target.closest("a[data-nw-gallery]");
    if (!a) {
      var card = e.target.closest(".portfolio-three-item");
      if (!card || e.target.closest("a, button")) return;
      a = card.querySelector(".portfolio-three-thumb a[data-nw-gallery]");
      if (!a) return;
    }
    e.preventDefault();
    e.stopPropagation();
    openViewer(a.getAttribute("data-nw-gallery"), a);
  }, true);

  function syncFromHash() {
    var r = fromHash();
    if (r) openViewer(r.id, document.activeElement && document.activeElement !== document.body ? document.activeElement : null);
    else if (lb && lb.parentNode) close();
  }
  window.addEventListener("hashchange", syncFromHash);
  if (document.readyState === "complete") syncFromHash();
  else window.addEventListener("load", syncFromHash);
})();

// Copy-email buttons, for visitors without a configured mail app.
(function () {
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-nw-copy]");
    if (!b) return;
    e.preventDefault();
    var text = b.getAttribute("data-nw-copy"), label = b.textContent;
    function done(ok) {
      b.textContent = ok ? "Copied ✓" : text;
      setTimeout(function () { b.textContent = label; }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    } else {
      var t = document.createElement("textarea");
      t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (x) {}
      document.body.removeChild(t); done(ok);
    }
  });
})();
