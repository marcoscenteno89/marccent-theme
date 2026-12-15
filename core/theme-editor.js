/*
 * The theme editors' roots in plain JS (components/theme/editor.js, removed by task 161, and mini-editor.js, removed by task 161). Each control is its own component
 * with its own setup (palette cards and swatches, design cards and select, the mode, glass and reset toggles), so the
 * roots only lay out the server's markup. The mini editor has one behaviour of its own: while the pointer is on an
 * editor scoped to an element, that element is ringed. The full editor (ThemeEditor) has none.
 */

const RING = 'inset 0 0 0 3px var(--primary)';

// The mini editor (data-component="mini-theme-editor", data-scope: "site" or an element's id): the ring.
export const setupMiniThemeEditor = (root) => {
  const scope = root.dataset.scope || 'site';
  if (scope === 'site') return () => {};
  const target = () => document.getElementById(scope);
  const onEnter = () => target()?.style.setProperty('box-shadow', RING);
  const onLeave = () => target()?.style.removeProperty('box-shadow');
  root.addEventListener('pointerenter', onEnter);
  root.addEventListener('pointerleave', onLeave);
  return () => {
    root.removeEventListener('pointerenter', onEnter);
    root.removeEventListener('pointerleave', onLeave);
  };
};
