/*
 * Expand button in plain JS (task 024): the twin of ExpandButton in components/ui/expand-button.js.
 *
 * A wide row (a div with role="group" and the content in its .btn-text) when there is room and the screen is 40rem or
 * wider. Otherwise, a toggle button (data-component="toggle-button", its popovertarget naming the panel) with the
 * content in a popover panel (data-component="toggle-panel"). core/components.js wires the toggle and its panel, as
 * for any toggle button. The swap watches the row (ResizeObserver) and measures the wide button by trying it at its
 * content's width in one layout pass (RowRoom, as in the React file).
 */

const NARROW = window.matchMedia('(width < 40rem)');
const ICON_RESERVED = [ 'fa-solid', 'fa-brands', 'fa-regular' ];

// The icon's name from its classes: "fa-solid fa-magnifying-glass btn-icon" → "magnifying-glass".
const iconName = (wide) => {
  const i = wide.querySelector('.btn-icon');
  const cls = i && [ ...i.classList ].find((c) => c.startsWith('fa-') && !ICON_RESERVED.includes(c));
  return cls ? cls.slice(3) : '';
};

// The toggle button that stands in for the wide button on a narrow screen or in a cramped row.
const toggleButton = ({ icon, label, toggleId, panelId }) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn';
  btn.id = toggleId;
  btn.dataset.component = 'toggle-button';
  btn.dataset.icon = icon;
  btn.dataset.activeIcon = 'xmark';
  btn.title = label;
  btn.setAttribute('aria-label', label);
  btn.setAttribute('popovertarget', panelId);
  const i = document.createElement('i');
  i.dataset.component = 'icon';
  i.className = `fa-solid fa-${icon} btn-icon`;
  i.setAttribute('aria-hidden', 'true');
  btn.append(i);
  return btn;
};

// The popover panel the toggle opens. The content moves into it; the caller appends it.
const togglePanel = ({ label, panelId }) => {
  const panel = document.createElement('div');
  panel.id = panelId;
  panel.dataset.component = 'toggle-panel';
  panel.setAttribute('popover', 'auto');
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', label);
  panel.className = 'toggle-panel bg border round shadow pad-sm';
  return panel;
};

// The button at a width for one layout: its width then, and whether the row still holds all its items.
const trial = (row, el, width) => {
  const box = row.getBoundingClientRect();
  const pad = getComputedStyle(row);
  const start = box.left + parseFloat(pad.paddingLeft);
  const end = box.right - parseFloat(pad.paddingRight);
  el.style.transition = 'none';
  el.style.maxWidth = 'none';
  el.style.width = width;
  const measured = el.offsetWidth;
  const items = [ ...row.children ].map((child) => child.getBoundingClientRect()).filter((item) => item.width);
  el.style.width = '';
  el.style.maxWidth = '';
  el.offsetWidth; // the resting width applies before the transition comes back, so it doesn't animate
  el.style.transition = '';
  const fits = items.every((item) => item.left >= start - 1 && item.right <= end + 1);
  return { width: measured, fits };
};

let uid = 0;

/**
 * The setup for one wide Expand button: it keeps the wide row, or swaps it for the toggle and panel.
 * @param {HTMLElement} wide - [data-component="expand-button"] (role="group")
 */
const setupExpand = (wide) => {
  const row = wide.parentElement;
  const content = wide.querySelector('.btn-text');
  if (!row || !content) return;
  const label = wide.getAttribute('aria-label') ?? '';
  const icon = iconName(wide);
  const panelId = `expand-panel-${++uid}`;
  const toggleId = `expand-toggle-${uid}`;

  let shown = wide; // the element in the row now: the wide one, or the toggle button
  let panel = null;
  let cramped = false;
  let need = 0; // the wide content's width, measured while it's wide

  // Builds the toggle button and its panel around the content (which moves into the panel).
  const toToggle = () => {
    const btn = toggleButton({ icon, label, toggleId, panelId });
    panel = togglePanel({ label, panelId });
    panel.append(...content.childNodes);
    wide.replaceWith(btn, panel);
    shown = btn;
  };

  // Puts the content back in the wide button and the wide button back in the row.
  const toWide = () => {
    if (!panel) return;
    const btn = shown;
    content.append(...panel.childNodes);
    btn.replaceWith(wide);
    panel.remove();
    panel = null;
    shown = wide;
  };

  // Whether the content fits in the row, measured while the wide button is at rest.
  const check = () => {
    const wideNow = shown === wide && !wide.matches(':hover, :focus-within');
    if (!wideNow && !need) return;
    const { width, fits } = trial(row, shown, wideNow ? 'max-content' : `${need}px`);
    if (wideNow) {
      need = width;
      wide.style.setProperty('--open-width', `${width}px`);
    }
    cramped = !fits;
    apply();
  };

  // The narrow screen, or no room in the row: the toggle; otherwise the wide button.
  const apply = () => {
    const toggle = NARROW.matches || cramped;
    if (toggle && shown === wide) toToggle();
    if (!toggle && shown !== wide) toWide();
  };

  // The observer belongs to the row, not to the wide button. The engine calls a setup's undo when the wide button leaves
  // the page, which happens when the toggle replaces it; the row must keep being watched after that. So there is no
  // undo: the watch stops itself once the row has left the page.
  const stop = () => {
    observer.disconnect();
    NARROW.removeEventListener('change', onNarrow);
  };
  const observer = new ResizeObserver(() => {
    if (!row.isConnected) return stop();
    if (!NARROW.matches) check();
  });
  const onNarrow = () => apply();
  observer.observe(row);
  NARROW.addEventListener('change', onNarrow);
  if (!NARROW.matches) check();
  apply();
};

export { setupExpand };
