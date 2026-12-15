/*
 * SwipeRow: one row of slides that scrolls sideways, with no Swiper and no React. The palette squares in the mini editor
 * are the first use (the React one is SwatchSlider in components/theme/palette-swatches.js, removed by task 161). The row's own children are
 * the slides. The row gets a gap of 8px and a padding of 4px (so a ring round a slide isn't clipped).
 *
 *   const row = swipeRow(el, { index: 2, onOverflow: (more) => pill.hidden = !more });
 *   row.goTo(3, true);      // smooth scroll, only if slide 3 is out of view
 *   row.overflows();        // true while some slides are out of view
 *   row.destroy();
 *
 * It starts at `index` with no animation. goTo(index, animate) scrolls to a slide only when it's out of view. When the
 * row or its first slide changes size (the fonts load, a design style or the type changes), it measures again and
 * brings the slide in use back into view with no animation. onOverflow(boolean) fires when the overflow changes, so a
 * pager can show only while some slides are out of view (the row locks when they all fit).
 */
const GAP = '8px';
const PAD = 4;

/**
 * @param {HTMLElement} row - The scrolling row; its children are the slides.
 * @param {Object} [opts]
 * @param {number} [opts.index=0] - The slide in use: brought into view at once, and again after a resize.
 * @param {(more: boolean) => void} [opts.onOverflow] - Called with true while some slides are out of view.
 * @returns {{ goTo: (index: number, animate?: boolean) => void, overflows: () => boolean, destroy: () => void }}
 */
const swipeRow = (row, { index = 0, onOverflow } = {}) => {
  Object.assign(row.style, {
    display: 'flex',
    gap: GAP,
    padding: `${PAD}px`,
    overflowX: 'auto',
    overflowY: 'hidden',
    scrollbarWidth: 'none',
    boxSizing: 'border-box',
  });
  row.style.minWidth = '0';
  let current = index;
  let more = false;
  // The slides are the row's children: read them each time, the caller may change the list.
  const slides = () => [ ...row.children ];
  // Some slide is out of view: the row is wider than its box (the padding counts in scrollWidth on both sides).
  const overflows = () => row.scrollWidth > row.clientWidth + 0.5;
  const report = () => {
    const next = overflows();
    if (next !== more) {
      more = next;
      if (onOverflow) onOverflow(more);
    }
  };
  // Scrolls by the amount that brings the slide's edge inside the row's box; the browser clamps it to the row's ends.
  const goTo = (to, animate = false) => {
    current = to;
    const slide = slides()[to];
    if (!slide || !row.isConnected) return;
    const box = row.getBoundingClientRect(), rect = slide.getBoundingClientRect();
    let delta = 0;
    if (rect.left < box.left + PAD) delta = rect.left - box.left - PAD;
    else if (rect.right > box.right - PAD) delta = rect.right - box.right + PAD;
    if (delta === 0) return; // in view already
    row.scrollTo({ left: row.scrollLeft + delta, behavior: animate ? 'smooth' : 'instant' });
  };
  const update = () => {
    report();
    goTo(current, false);
  };
  const observer = new ResizeObserver(() => update());
  observer.observe(row);
  const first = slides()[0];
  if (first) observer.observe(first);
  goTo(current, false);
  report();
  return {
    goTo,
    overflows: () => more,
    destroy: () => observer.disconnect(),
  };
};

export { swipeRow };
