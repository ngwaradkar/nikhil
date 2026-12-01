// Phosphor icons served locally (no CDN dependency)
(function () {
  var head = document.getElementsByTagName("head")[0];
  ["regular", "bold", "fill"].forEach(function (w) {
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "assets/vendor/phosphor/" + w + "/style.css";
    head.appendChild(link);
  });
})();
