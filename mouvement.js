// Le mouvement des pages Parlons IA : blocs qui montent à l'arrivée, films et cartes qui s'animent à l'écran,
// et l'image d'une carte qui devient celle de la page ouverte.
(() => {
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ce qui bouge en boucle ne tourne qu'à l'écran
  const vu = new IntersectionObserver((l) => l.forEach(({ target: e, isIntersecting: on }) => {
    e.classList.toggle("vu", on);
    e.querySelectorAll("[data-film]").forEach((v) => (on && !calme ? v.play().catch(() => {}) : v.pause()));
  }), { rootMargin: "40px" });
  document.querySelectorAll(".vi").forEach((e) => vu.observe(e));

  // les blocs situés plus bas montent un par un ; ce qui est déjà visible ne bouge pas
  if (!calme) {
    const io = new IntersectionObserver((l) => l.forEach(({ target: e, isIntersecting: on }) => {
      if (!on) return;
      e.classList.add("la"); io.unobserve(e);
      setTimeout(() => e.classList.remove("mt", "la"), 1300);
    }), { rootMargin: "0px 0px -7% 0px" });
    const blocs = ".rg > a, .rs h2, .suite > div, main h2, main article, main details, .article-visual, .article-card, .dc-step, .prompt-panel, .fix-row, .dc-prompt, .dc-tip, .dc-box, .pi-need, .ma-rule, .example-card, .pack-block, .guide-body > *";
    document.querySelectorAll(blocs).forEach((e) => {
      if (e.closest("[data-reveal], [hidden], .article-modal") || e.parentElement.closest(".mt") || e.getBoundingClientRect().top < innerHeight) return;
      e.style.setProperty("--i", [...e.parentElement.children].indexOf(e) % 4);
      e.classList.add("mt"); io.observe(e);
    });
  }

  // d'une page à l'autre : la carte touchée garde son image
  const nomme = (e) => e && (e.style.viewTransitionName = "visuel");
  const carte = (url) => [...document.querySelectorAll("a[href]")].find((a) => a.href === url && a.querySelector(".vi"))?.querySelector(".vi");
  addEventListener("pageswap", (e) => e.viewTransition && nomme(carte(e.activation?.entry?.url)));
  addEventListener("pagereveal", (e) => e.viewTransition && !document.querySelector(".vh") && nomme(carte(window.navigation?.activation?.from?.url)));
  addEventListener("pageshow", () => document.querySelectorAll(".vi:not(.vh)").forEach((e) => setTimeout(() => (e.style.viewTransitionName = ""), 900)));
})();
