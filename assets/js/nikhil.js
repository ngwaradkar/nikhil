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
