/*
 * StepBar (nav.js (React, removed by task 131)): steps as chevrons; clicking one picks it. The steps before the current one are
 * filled and show a check, the current one takes the gradient and aria-current="step", the rest are a neutral.
 * The markup has every step (the React one renders the same); this only moves the current one. A pick fires
 * marccent:pick (detail: { index }), bubbling from the bar.
 */
const pendingFill = 'color-mix(in srgb, var(--body-color) 14%, var(--surface))';

// One step, as its index sits against the current one: done, current, or to come.
const paintStep = (step, i, current) => {
  step.classList.toggle('bg-primary', i < current);
  step.classList.toggle('bg-gradient', i === current);
  step.style.color = i > current ? 'inherit' : 'var(--light)';
  step.style.backgroundColor = i > current ? pendingFill : '';
  if (i === current) step.setAttribute('aria-current', 'step');
  else step.removeAttribute('aria-current');
  const num = step.querySelector(':scope > strong');
  if (num) {
    num.innerHTML = i < current
      ? '<i data-component="icon" class="fa-solid fa-check" aria-hidden="true"></i>'
      : String(i + 1);
  }
};

const stepBar = (nav) => {
  const steps = [ ...nav.querySelectorAll(':scope > [data-component="step-bar-step"]') ];
  let current = Math.max(0, steps.findIndex((s) => s.getAttribute('aria-current') === 'step'));
  const paint = () => steps.forEach((step, i) => paintStep(step, i, current));
  paint();
  const stops = steps.map((step, i) => {
    const onClick = () => {
      current = i;
      paint();
      nav.dispatchEvent(new CustomEvent('marccent:pick', { detail: { index: i }, bubbles: true }));
    };
    step.addEventListener('click', onClick);
    return () => step.removeEventListener('click', onClick);
  });
  return () => stops.forEach((stop) => stop());
};

export { stepBar };
