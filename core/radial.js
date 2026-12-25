/*
 * RadialMenu's ring (nav.js (React, removed by task 131), plain JS here): on open, the items fan out around the round button.
 * Item i sits at angle i * 360 / count - 90 (the top is first), out by the radius, and the transform React sets is
 * `rotate(angle) translate(radius) rotate(-angle)`. The radius is in the ring's markup: its width is
 * calc(R * 2 + 3rem), so R is read from there (5rem by default). The button toggles aria-expanded and turns its plus
 * into an x (rotate 135deg); Escape closes and gives focus back to the button; a picked item closes the ring.
 * ArrowDown on the closed button opens the ring and focuses its first item (APG Menu Button).
 * Everything else the markup has as inline styles (the delays, the sizes) stays as it is.
 */
import { angle, ringTransform } from './ring';
import { Cleanup } from './cleanup';

const DEFAULT_RADIUS = '5rem';

const radiusOf = (ring) => {
  const match = /calc\(\s*([\d.]+rem)\s*\*\s*2/.exec(ring.style.width);
  return match ? match[1] : DEFAULT_RADIUS;
};

const radialMenu = (ring) => {
  const button = ring.querySelector(':scope > [data-name="toggle"]');
  if (!button) return;
  const items = [ ...ring.querySelectorAll(':scope > [data-component="radial-menu-item"]') ];
  const radius = radiusOf(ring);
  let open = button.getAttribute('aria-expanded') === 'true';

  // Every item and the button's turn follow the open state.
  const paint = () => {
    button.setAttribute('aria-expanded', String(open));
    button.style.rotate = open ? '135deg' : '0deg';
    items.forEach((item, i) => {
      const deg = angle(i / items.length, -90);
      item.style.transform = open ? ringTransform(deg, radius) : 'none';
      item.style.opacity = open ? '1' : '0';
      item.style.pointerEvents = open ? 'auto' : 'none';
      item.tabIndex = open ? 0 : -1;
      item.setAttribute('aria-hidden', String(!open));
    });
  };
  const set = (on) => { open = on; paint(); };

  // Opening the menu moves focus to its first item (APG Menu Button).
  const onButton = () => {
    set(!open);
    if (open) items[0]?.focus();
  };
  const onEscape = (e) => {
    if (e.key !== 'Escape' || !open) return;
    set(false);
    button.focus();
  };
  const onPick = () => set(false);

  // With the menu open, ArrowDown and ArrowUp move focus between the items (wrapping at the ends), Home and End go to
  // the first and last. The ArrowDown that opened the menu (onArrowDown) also bubbles up here: it is already handled.
  const onArrows = (e) => {
    if (!open || !items.length || e.defaultPrevented) return;
    const last = items.length - 1;
    const current = items.indexOf(document.activeElement);
    let next;
    if (e.key === 'ArrowDown') next = current < 0 || current === last ? 0 : current + 1;
    else if (e.key === 'ArrowUp') next = current <= 0 ? last : current - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    items[next].focus();
  };
  const onArrowDown = (e) => {
    if (e.key !== 'ArrowDown' || open || !items.length) return;
    e.preventDefault();
    set(true);
    items[0].focus();
  };

  const cleanup = new Cleanup();
  cleanup.listen(button, 'click', onButton);
  cleanup.listen(button, 'keydown', onArrowDown);
  cleanup.listen(document, 'keydown', onEscape);
  cleanup.listen(ring, 'keydown', onArrows);
  items.forEach((item) => cleanup.listen(item, 'click', onPick));
  paint();
  return () => cleanup.undo();
};

export { radialMenu };
