'use strict';
(() => {
  const plate = document.querySelector('[data-study]');
  if (!plate || !Element.prototype.animate || !('IntersectionObserver' in window)) return;
  const button = plate.querySelector('.replay');
  const label = button.querySelector('.replay-label');
  const marker = plate.querySelector('.playhead');
  if (getComputedStyle(marker).position !== 'absolute') return;
  const cues = Array.from(plate.querySelectorAll('[data-cue]'));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const length = 1600;
  let animations = [];
  let generation = 0;

  function stop() {
    generation++;
    animations.forEach(animation => animation.cancel());
    animations = [];
    plate.classList.remove('is-playing');
    label.textContent = 'Play trace';
  }

  // An intersection callback can trail an instant scroll or focus change by a frame.
  function visibleNow() {
    const { top, bottom, left, right, width, height } = plate.getBoundingClientRect();
    return width > 0 && height > 0 && bottom > 0 && right > 0
      && top < window.innerHeight && left < window.innerWidth;
  }

  function play() {
    if (motion.matches || document.hidden) return;
    if (animations.length) {
      stop();
      return;
    }
    if (!visibleNow()) return;
    const attempt = ++generation;
    plate.classList.add('is-playing');
    label.textContent = 'Stop trace';
    const scan = marker.animate(
      [{ transform: 'translateX(0%)' }, { transform: 'translateX(99.5%)' }],
      { duration: length, easing: 'linear', fill: 'both' }
    );
    animations.push(scan);
    for (const cue of cues) {
      const [start, end] = cue.dataset.cue.split(' ').map(Number);
      animations.push(cue.animate(
        [{ backgroundColor: '#f1d190', color: '#16221a' }, { backgroundColor: '#f1d190', color: '#16221a' }],
        { duration: length * (end - start), delay: length * start, fill: 'none', easing: 'linear' }
      ));
    }
    scan.finished.then(() => {
      if (generation === attempt) stop();
    }, () => {});
  }

  function capability() {
    if (motion.matches && document.activeElement === button) {
      plate.querySelector('#study-title').focus({ preventScroll: true });
    }
    stop();
    button.hidden = motion.matches;
  }

  const observer = new IntersectionObserver(entries => {
    const latest = entries[entries.length - 1];
    if (!latest.isIntersecting && !visibleNow()) stop();
  });
  observer.observe(plate);
  button.addEventListener('click', play);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  window.addEventListener('pagehide', stop);
  motion.addEventListener('change', capability);
  capability();
})();
