const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (window.Lenis && !reducedMotion) {
  const lenis = new Lenis({
    allowNestedScroll: true,
    anchors: { offset: -72 },
  });

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };

  requestAnimationFrame(raf);
}
