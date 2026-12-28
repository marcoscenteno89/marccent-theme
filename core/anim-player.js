import { clamp } from '../lib/helpers';

/*
 * AnimPlayer (components/visuals/animations.js, removed by task 163), plain JS: the picked animation plays large on the stage, and its
 * card's Play button is pressed. Pressing another card's Play: the stage takes that card's animation (its data-name,
 * the name, the line, the "Now playing" count), and the canvases rebuild on the new name (components/canvas/canvas-background.js).
 * The cards are a plain grid: no slider.
 */
const setupAnimPlayer = (player) => {
  const stage = player.querySelector(':scope > article');
  const cards = [ ...(player.querySelector(':scope > .grid')?.children ?? []) ];
  if (!stage || !cards.length) return;
  const anim = stage.querySelector('[data-component="animation"]');
  const kicker = stage.querySelector('small');
  const title = stage.querySelector('h3');
  const line = stage.querySelector('p');
  const picks = cards.map((card) => card.querySelector('[data-name="play"]'));
  const info = cards.map((card) => ({
    key: card.querySelector('[data-component="animation"]').dataset.name,
    name: card.querySelector('.fw-bold').textContent,
    about: card.querySelector('.fs-sm').textContent,
  }));

  // The picked card: its Play pressed, its outline and shadow; the stage shows its animation.
  const show = (i) => {
    player.dataset.active = String(i);
    const cur = info[i];
    anim.dataset.name = cur.key;
    anim.setAttribute('aria-label', `${cur.name} animation`);
    kicker.textContent = `Now playing · ${i + 1} / ${info.length}`;
    title.textContent = cur.name;
    line.textContent = cur.about;
    cards.forEach((card, n) => {
      const on = n === i;
      card.classList.toggle('shadow-lg', on);
      card.classList.toggle('shadow', !on);
      card.style.borderColor = on ? 'var(--primary)' : '';
      picks[n].setAttribute('aria-pressed', String(on));
      picks[n].classList.toggle('gradient', on);
      picks[n].classList.toggle('outline-primary', !on);
    });
  };

  // Each Play is a Toggle button (core/components.js flips it and says so with marccent:toggle). Whichever Play was
  // pressed is the one shown, and it stays pressed when it was already the one: show() sets the whole row again.
  const onToggle = (event) => {
    const i = picks.indexOf(event.target);
    if (i !== -1) show(i);
  };
  player.addEventListener('marccent:toggle', onToggle);
  show(clamp(Number(player.dataset.active) || 0, 0, info.length - 1));
  return () => player.removeEventListener('marccent:toggle', onToggle);
};

export { setupAnimPlayer };
