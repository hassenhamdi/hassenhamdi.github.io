// Progressive enhancement: the first illustration and the whole portfolio work without JS.
(() => {
  const group = document.querySelector('.plate-control');
  const image = document.querySelector('#plate-art');
  const title = document.querySelector('#plate-title');
  const number = document.querySelector('#plate-number');
  if (!group || !image || !title || !number) return;
  const studies = [
    ['Fold', 'ridge', 'A wireframe of a tall, winding ridge.'],
    ['Echo', 'ripple', 'Concentric wireframe ripples circle a central peak.'],
    ['Pair', 'saddle', 'Two unequal wireframe peaks share a shallow saddle.']
  ];
  const buttons = [...group.querySelectorAll('button')];
  group.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-study]');
    if (!button || !group.contains(button)) return;
    const index = Number(button.dataset.study);
    if (!studies[index]) return;
    const [name, asset, description] = studies[index];
    image.src = './assets/' + asset + '.svg';
    image.alt = description;
    title.textContent = name;
    number.textContent = String(index + 1).padStart(2, '0');
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
  });
  group.hidden = false;
})();
