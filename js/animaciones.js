/* Animaciones con GSAP + ScrollTrigger (archivos en js/vendor/).
   Si GSAP no carga, la web se ve igual pero sin animaciones. */
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Entrada de la portada
    gsap.timeline({ defaults: { duration: 0.8, ease: "power3.out" } })
      .from(".hero h1", { y: 40, autoAlpha: 0 })
      .from(".hero .lead, .hero .cta, .hero .facts", { y: 24, autoAlpha: 0, stagger: 0.12 }, "-=0.5")
      .from(".hero .frame", { scale: 0.94, autoAlpha: 0 }, "-=0.7");

    // Aparición al hacer scroll
    const reveal = ".grid > button, .style, .list li, .studio-hero, .studio > *, .care > li, .care-warn > div, .info .card, .steps > div";
    gsap.set(reveal, { y: 30, autoAlpha: 0 });
    ScrollTrigger.batch(reveal, {
      start: "top 90%",
      once: true,
      onEnter: els => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out", stagger: 0.08, overwrite: true })
    });
  });
})();
