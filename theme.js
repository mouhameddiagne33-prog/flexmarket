/* Mode clair / sombre (vert foncé). Mémorisé dans le navigateur. */
(function () {
  var cle = "fm-theme";
  function appliquer(t) { document.documentElement.setAttribute("data-theme", t); }
  appliquer(localStorage.getItem(cle) === "dark" ? "dark" : "light");
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#themeBtn");
    if (!b) return;
    var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    appliquer(t);
    localStorage.setItem(cle, t);
  });
})();
