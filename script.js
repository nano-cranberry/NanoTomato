// NanoTomato: small bits of interactivity, no frameworks.

document.documentElement.classList.add("js");

// "Download NanoTomato!" -> opens the NanoTomato app
(function () {
  var button = document.getElementById("download-btn");

  if (!button) return;

  button.addEventListener("click", function () {
    window.location.href = "app/";
  });
})();

// Gently fade sections in as you scroll
(function () {
  var items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  items.forEach(function (el) { observer.observe(el); });
})();
