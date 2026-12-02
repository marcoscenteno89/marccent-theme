import { spin } from './spins';

/*
 * SolarSystem: the Sun and eight planets going round it, each on its own arm that spins (the planets' data-lap and
 * data-from set the speed and start; Spins, core/spins.js). Clicking a planet (its button, data-name) names it in the
 * status line below with its fact, and marks it; clicking it again clears it. The motion waits while the pointer is over
 * it or focus is inside it, and stays still for reduced motion. The plain-JS twin of effects.js's SolarSystem. The facts
 * are the same as its PLANETS list (kept here, so the markup needs no data-fact).
 */
const FACTS = {
  Mercury: 'The smallest planet, and the closest to the Sun.',
  Venus: 'The hottest planet: its thick clouds trap the heat.',
  Earth: 'Home: the only planet known to have life.',
  Mars: 'The red planet, home of the tallest volcano known.',
  Jupiter: 'The biggest planet: over a thousand Earths would fit inside.',
  Saturn: 'Its rings are ice and rock, most of them smaller than a house.',
  Uranus: 'It spins on its side, rolling round the Sun.',
  Neptune: 'The windiest planet: storms faster than the speed of sound.',
};
const IDLE = 'Click a planet; hover to pause.';

const setupSolarSystem = (root) => {
  const box = root.querySelector(':scope > .cq');
  const status = root.querySelector(':scope > p');
  const planets = [ ...root.querySelectorAll('button[data-name]') ];
  const stopSpin = box ? spin(box) : () => {};

  // The planet's glow (its disc) and aria-pressed, as the React component renders them.
  const mark = (button, on) => {
    button.setAttribute('aria-pressed', String(on));
    const disc = button.querySelector('.circle');
    if (disc) disc.style.boxShadow = on ? '0 0 0 .5cqi var(--primary)' : '';
  };
  const say = (name) => {
    if (!status) return;
    if (!name) { status.textContent = IDLE; return; }
    const strong = Object.assign(document.createElement('strong'), { textContent: name });
    status.replaceChildren(strong, `: ${FACTS[name] ?? ''}`);
  };
  const onClick = (button) => {
    const picking = button.getAttribute('aria-pressed') !== 'true';
    planets.forEach((p) => mark(p, false));
    if (picking) mark(button, true);
    say(picking ? button.dataset.name : null);
  };
  const listeners = planets.map((button) => {
    const fn = () => onClick(button);
    button.addEventListener('click', fn);
    return () => button.removeEventListener('click', fn);
  });
  return () => {
    stopSpin();
    listeners.forEach((off) => off());
  };
};

export { setupSolarSystem, FACTS };
