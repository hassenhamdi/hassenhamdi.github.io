// The site is complete without scripts. Give the hero print a shallow tilt for fine pointers.
(() => {
  const art = document.querySelector('[data-tilt]');
  if (!art) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
  let frame = 0;
  function clear() {
    cancelAnimationFrame(frame);
    art.style.removeProperty('--rx');
    art.style.removeProperty('--ry');
  }
  art.addEventListener('pointermove', (event) => {
    if (!motion.matches || event.pointerType !== 'mouse') return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const area = art.getBoundingClientRect();
      const limit = (n) => Math.max(-2, Math.min(2, n));
      art.style.setProperty('--rx', limit(4 * (.5 - (event.clientY - area.top) / area.height)) + 'deg');
      art.style.setProperty('--ry', limit(4 * ((event.clientX - area.left) / area.width - .5)) + 'deg');
    });
  });
  art.addEventListener('pointerleave', clear);
  motion.addEventListener('change', clear);
})();
