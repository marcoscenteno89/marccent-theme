import { define, defineLazy } from './enhance';
import { parseList } from '../lib/helpers';
import { keepTabInside, rememberOpener, returnFocus } from '../lib/dialog-focus';
import { closeMenus } from './close-menus';
import { keepPlaced } from './place';
import { tooltip } from './tooltip';
import { watchScrolled } from './scrolled';
import { watchInView } from './in-view';
import { watchInverseMode } from './inverse-mode';
import { typesetElement } from './typeset';
import { setButton } from './set-button';
import { Storage } from '../lib/util/class';
import { MS } from '../lib/util/time';
import { toastSI, setupToast } from './toasts';
import { setupSliderPager } from './slider-pager';
import { Slider } from './slider';
import './forms'; // Form and StepForm: define() in core/forms.js

/*
 * The components the markup engine (core/enhance.js) wires up: the same markup the React components render, so a
 * page from PHP, a Django template or plain HTML behaves the same. Each setup is the plain-JS twin of its component's
 * behavior; what the browser does on its own (a <details> dropdown, a popovertarget button, CSS hovers, the dock) needs
 * none. Canvas backgrounds, pointer hovers and paused off-screen animations are page-wide (core/browser.js).
 */

const listen = (target, type, fn, opts) => {
  target.addEventListener(type, fn, opts);
  return () => target.removeEventListener(type, fn, opts);
};
// A teardown of several stops. A stop may be false (a setup's condition that didn't hold, as the toggle button's
// `attr === 'aria-expanded' && listen(…)`), so only the functions are called.
const all = (stops) => () => stops.forEach((stop) => { if (typeof stop === 'function') stop(); });

// A toggle button's state: its attribute, its icon (data-icon / data-active-icon) and the marccent:toggle event.
const setToggle = (btn, attr, on) => {
  btn.setAttribute(attr, on);
  const icon = on ? btn.dataset.activeIcon : btn.dataset.icon;
  if (icon) setButton(btn, { icon });
  btn.dispatchEvent(new CustomEvent('marccent:toggle', { detail: on, bubbles: true }));
};

/*
 * Toggle button (ToggleButton): a disclosure (aria-controls → aria-expanded) or a pressed toggle (aria-pressed)
 * flips on click, swaps between data-icon and data-active-icon, and says so with a marccent:toggle event (detail: on)
 * that the nav listens to. A disclosure closes on Esc, unless data-close-on-escape="false" (the sidebar's collapse
 * button: Esc doesn't collapse it). One with a panel (popovertarget) is the browser's to open.
 */
define('toggle-button', (btn) => {
  if (btn.hasAttribute('popovertarget')) return;
  const attr = btn.hasAttribute('aria-controls') ? 'aria-expanded' : btn.hasAttribute('aria-pressed') ? 'aria-pressed' : null;
  if (!attr) return;
  const set = (on) => setToggle(btn, attr, on);
  const isOn = () => btn.getAttribute(attr) === 'true';
  const closesOnEscape = attr === 'aria-expanded' && btn.dataset.closeOnEscape !== 'false';
  return all([
    listen(btn, 'click', () => set(!isOn())),
    closesOnEscape && listen(document, 'keydown', (e) => e.key === 'Escape' && isOn() && set(false)),
  ]);
});

/*
 * Toggle button's panel (.toggle-panel, a popover): under its button, following it as the page scrolls; focus moves
 * into it once shown. Its button's state follows the popover, whatever opened or closed it (the button, Esc, a tap
 * outside): aria-expanded, the icon swapped as Toggle button's, and the marccent:toggle event. Folded (in a
 * .toggle-fold): under the band its button sits in (its .wrap-fluid: the header), as wide as it.
 */
define('toggle-panel', (panel) => {
  const button = document.querySelector(`[popovertarget="${panel.id}"]`);
  if (!button) return;
  const band = panel.parentElement?.classList.contains('toggle-fold') ? button.closest('.wrap-fluid') : null;
  const place = () => {
    // Folded, once its button hides (the band grew past 64rem), the panel is the content's place: an open popover
    // would stay a box in the top layer, so it closes.
    if (band && !button.checkVisibility()) return panel.matches(':popover-open') && panel.hidePopover();
    const r = (band ?? button).getBoundingClientRect();
    const top = band ? r.bottom : r.bottom + 8;
    panel.style.top = `${top}px`;
    panel.style.maxHeight = `min(60vh, calc(100dvh - ${top}px - 1rem))`;
    if (band) Object.assign(panel.style, { left: `${r.left}px`, width: `${r.width}px` });
  };
  const set = (on) => setToggle(button, 'aria-expanded', on);
  return all([
    listen(panel, 'beforetoggle', (e) => e.newState === 'open' && place()),
    listen(panel, 'toggle', (e) => {
      set(e.newState === 'open');
      if (e.newState === 'open') panel.querySelector('select, input, textarea, button, a[href], [tabindex]')?.focus();
    }),
    listen(window, 'scroll', place, { passive: true }),
    listen(window, 'resize', place),
  ]);
});

// Menu: its dropdowns close on an outside click and Esc, and a hover menu opens on hover.
define('menu', (menu) => closeMenus(menu));

// Tooltip and LinkPreview: the box (role="tooltip") and its trigger (aria-describedby naming it).
// The toast: its stack and a "Show toast" button (core/toasts.js).
define('toast', setupToast);

define('tooltip', (tip) => {
  const trigger = document.querySelector(`[aria-describedby~="${CSS.escape(tip.id)}"]`);
  if (!trigger) return;
  trigger.removeAttribute('title');
  return tooltip(tip, trigger, { side: tip.dataset.placement, interactive: tip.classList.contains('tooltip-card') });
});

// Calendar: the month grid in its element (core/calendar.js); data-mode, data-week-start… are its options.
defineLazy('calendar', () => import('./calendar').then(({ calendar }) => (el) => calendar(el)));

// Orbit: its pointer and hub turn to the picked item; a click on an item picks it (core/orbit.js, task 012).
defineLazy('orbit', () => import('./orbit').then(({ setupOrbit }) => setupOrbit));
defineLazy('orbit-item', () => import('./orbit').then(({ setupOrbitItem }) => setupOrbitItem));

// Expand button: a wide row, or the toggle and its panel on a narrow screen or where the row has no room (core/expand.js, task 024).
defineLazy('expand-button', () => import('./expand').then(({ setupExpand }) => setupExpand));

// Popover: the panel beside its button (popovertarget naming it); the browser opens and closes it.
define('popover', (panel) => {
  const button = document.querySelector(`[popovertarget="${CSS.escape(panel.id)}"]`);
  return button ? keepPlaced(panel, () => button, panel.dataset.placement || 'bottom') : undefined;
});

/*
 * Modal and Drawer (a <dialog>): anything on the page with data-opens="<the dialog's id>" opens it (one listener per
 * dialog, so openers added later work too); [data-close] inside closes it, and so does a click on the backdrop.
 */
const dialog = (el) => all([
  listen(document, 'click', (e) => {
    if (el.id && e.target.closest?.(`[data-opens="${CSS.escape(el.id)}"]`) && !el.open) {
      rememberOpener(el);
      el.showModal();
    }
  }),
  listen(el, 'click', (e) => {
    if (e.target === el || e.target.closest('[data-close]')) el.close();
  }),
  // APG dialog pattern: focus stays inside while it is open, and returns to the opener on close (lib/dialog-focus.js).
  listen(el, 'keydown', (e) => keepTabInside(el, e)),
  listen(el, 'close', () => returnFocus(el)),
]);
define('modal', dialog);

// PaletteSwatches: the saved palettes as squares to use, a swiped row with the slider (core/palette-swatches.js).
defineLazy('palette-swatches', () => import('./palette-swatches').then(({ setupPaletteSwatches }) => setupPaletteSwatches));

// The design styles: a card per style with a Use toggle (design-cards), and the style as a select in an expand button (design-select).
defineLazy('design-cards', () => import('./design-cards').then(({ setupDesignCards }) => setupDesignCards));
defineLazy('design-select', () => import('./design-cards').then(({ setupDesignSelect }) => setupDesignSelect));
// PaletteCards: the saved palettes to use or delete, with the Add palette dialog (core/palette-cards.js).
defineLazy('palette-cards', () => import('./palette-cards').then(({ setupPaletteCards }) => setupPaletteCards));
// The theme toggles: rainbow, mode, glass and reset, each on its own element (core/theme-toggles.js).
defineLazy('rainbow-toggle', () => import('./theme-toggles').then(({ setupRainbowToggle }) => setupRainbowToggle));
defineLazy('mode-toggle', () => import('./theme-toggles').then(({ setupModeToggle }) => setupModeToggle));
defineLazy('glass-toggle', () => import('./theme-toggles').then(({ setupGlassToggle }) => setupGlassToggle));
defineLazy('theme-reset', () => import('./theme-toggles').then(({ setupThemeReset }) => setupThemeReset));

// The mini theme editor's row (its one behaviour: the ring round the element it themes). The full editor has no setup:
// its tiles are their own components.
defineLazy('mini-theme-editor', () => import('./theme-editor').then(({ setupMiniThemeEditor }) => setupMiniThemeEditor));
define('drawer', dialog);

/*
 * Carousel: its slides in a Swiper (the React Carousel, removed by task 164, uses the same Swiper), with the
 * pager after it: previous | "2 / 8" | next. The keyboard moves between slides (Swiper's Keyboard module).
 */
// SliderPager on its own: the Swiper before it is the slider it pages (core/slider-pager.js). Inside a carousel, the carousel's.
define('slider-pager', setupSliderPager);

// Marks the carousel as run by this script (the pager counts positions). A check can read it to tell which script ran.
define('carousel', (root) => {
  const container = root.querySelector(':scope > .swiper');
  if (!container) return () => {};
  root.dataset.pager = 'positions';
  const pager = root.querySelector(':scope > [data-component="slider-pager"]');
  return new Slider(container, { label: 'Carousel', pager }).start();
});

// FileDrop: drop zone, checks and the list of chosen files (core/file-drop.js).
defineLazy('file-drop', () => import('./file-drop').then(({ fileDrop }) => fileDrop));

// Section divider (Divider): one that follows the scroll; the rest is CSS.
defineLazy('divider', () => import('./divider').then(({ watchDivider }) => watchDivider));

// Consent: the cookie banner (core/consent.js).
defineLazy('consent', () => import('./consent').then(({ watchConsent }) => watchConsent));

// CountUp: its number counts up from 0 the first time it scrolls into view (core/count-up.js).
defineLazy('count-up', () => import('./count-up').then(({ countUp }) => countUp));

// Clock: a live clock, digital, analog or flip (core/clock.js).
defineLazy('clock', () => import('./clock').then(({ setupClock }) => setupClock));

// Counter, and a Stopwatch with its own Start / Stop (core/counter.js).
defineLazy('counter', () => import('./counter').then(({ setupCounter }) => setupCounter));
defineLazy('stopwatch', () => import('./counter').then(({ setupStopwatch }) => setupStopwatch));

// AnimPlayer (visuals/animations.js, removed by task 163): the picked animation on the stage (core/anim-player.js).
defineLazy('anim-player', () => import('./anim-player').then(({ setupAnimPlayer }) => setupAnimPlayer));

// Parallax: the box moves as the page scrolls, by data-speed (default 0.2; core/parallax.js). Where the CSS class moves it
// (animation-timeline: view(), styles/base/animations.css), the script does nothing, so the box never moves twice.
defineLazy('parallax', () => (CSS.supports('animation-timeline', 'view()')
  ? Promise.resolve(() => undefined)
  : import('./parallax').then(({ watchParallax }) => (el) => watchParallax(el, Number(el.dataset.speed ?? 0.2)))));

// Compare: the range input moves the divide (--pos on the root), without React (core/compare.js).
defineLazy('compare', () => import('./compare').then(({ compare }) => compare));

// Countdown: a blur-digit named "countdown" counts down from data-from (core/countdown.js). Other blur-digits stay as they are.
defineLazy('gauge', () => import('./gauge').then(({ setupGauge }) => setupGauge));
defineLazy('radar', () => import('./radar').then(({ setupRadar }) => setupRadar));
defineLazy('blur-digit', () => import('./countdown').then(({ watchCountdown }) => (el) => (el.dataset.name === 'countdown' ? watchCountdown(el) : undefined)));

/*
 * Sidebar: [data-collapse] (a Toggle button: aria-controls the sidebar, data-close-on-escape="false") narrows it to its
 * icons and back, remembered in this browser. Its icon and aria-expanded are the toggle button's; this follows its
 * marccent:toggle event (detail: expanded): its links' names hidden (into aria-label and title, like Menu iconOnly)
 * and its dropdowns hidden (no icon-only form). The state is saved with Storage. A value saved before that (the
 * "1" / "0" under LEGACY_SAVED, with no expiry) still counts until the next toggle replaces it. (The phone layout, a
 * top bar with the content in a Drawer, is the server's to render.)
 */
const SAVED = 'marccent-sidebar-state';
const LEGACY_SAVED = 'marccent-sidebar-collapsed';
const SAVED_FOR = 365 * MS.DAY;
define('sidebar', (sidebar) => {
  const button = sidebar.querySelector('[data-collapse]');
  if (!button) return;
  const storage = new Storage();
  const apply = (collapsed) => {
    sidebar.classList.toggle('collapsed', collapsed);
    button.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    // The Drawer's copy of the menu (a dialog, the phone layout's) keeps its names: only the sidebar's own menu collapses.
    const own = (el) => !el.closest('dialog');
    sidebar.querySelectorAll('.menu-dropdown').forEach((d) => { if (own(d)) d.hidden = collapsed; });
    sidebar.querySelectorAll('.menu-link > .text-truncate').forEach((t) => {
      if (!own(t)) return;
      const link = t.parentElement;
      t.hidden = collapsed;
      if (collapsed) {
        link.setAttribute('aria-label', t.textContent);
        link.title = t.textContent;
      } else {
        link.removeAttribute('aria-label');
        link.removeAttribute('title');
      }
    });
  };
  const readCollapsed = () => {
    try {
      const saved = storage.get(SAVED);
      if (saved !== null) return saved === true;
      return localStorage.getItem(LEGACY_SAVED) === '1';
    } catch {
      return false;
    }
  };
  const writeCollapsed = (collapsed) => {
    try {
      storage.set(SAVED, collapsed, SAVED_FOR);
      localStorage.removeItem(LEGACY_SAVED);
    } catch {}
  };
  // The markup says expanded: a saved collapsed state sets the toggle button (its aria-expanded and icon) to match.
  const collapsed = readCollapsed();
  button.setAttribute('aria-expanded', String(!collapsed));
  setButton(button, { icon: collapsed ? button.dataset.icon : button.dataset.activeIcon });
  apply(collapsed);
  return listen(sidebar, 'marccent:toggle', (event) => {
    if (event.target !== button) return;
    const expanded = event.detail;
    apply(!expanded);
    writeCollapsed(!expanded);
  });
});

/*
 * Code: the plain <pre> until the block comes near the screen, then CodeMirror (loaded then, its own chunk) in its
 * [data-code-host]; [data-copy] copies the code. An editor (Code with onChange) when it holds a <textarea> instead:
 * the form field, which works without JavaScript; the editor takes its place and writes every edit back into it
 * (and fires input), so the form posts the code as usual. Its name: the textarea's label (or aria-label);
 * data-minimum-lines: its height while nearly empty; a [data-format] button lays the code out.
 */
define('code', (box) => {
  const field = box.querySelector('textarea');
  const pre = field ? null : box.querySelector('pre');
  // Until CodeMirror swaps in, the <pre> may scroll sideways: reachable by keyboard.
  if (pre && !pre.hasAttribute('tabindex')) pre.tabIndex = 0;
  const code = field ? field.value : pre?.textContent ?? '';
  const write = (c) => {
    field.value = c;
    field.dispatchEvent(new Event('input', { bubbles: true }));
  };
  let view = null;
  let stopWatching = watchInView(box, async (near) => {
    if (!near || view) return;
    stopWatching();
    stopWatching = null;
    const { CodeView } = await import('./code-view');
    let host = box.querySelector('[data-code-host]');
    if (!host) {
      host = Object.assign(document.createElement('div'), { className: 'overflow-hidden' });
      (field ?? pre).after(host);
    }
    view = new CodeView(host, code, box.dataset.language, field ? {
      onChange: write,
      label: field.labels?.[0]?.textContent.trim() || field.getAttribute('aria-label') || undefined,
      minimumLines: Number(box.dataset.minimumLines) || undefined,
    } : {});
    await view.mount();
    if (view.destroyed) return;
    if (field) field.hidden = true;
    else pre?.remove();
  }, '200px');
  const copy = box.querySelector('[data-copy]');
  const format = box.querySelector('[data-format]');
  return all([
    format && listen(format, 'click', () => view?.format()),
    () => stopWatching?.(),
    () => view?.destroy(),
    () => field && (field.hidden = false),
    copy && listen(copy, 'click', async () => (await import('./code-view')).copyCode(code, toastSI)),
  ]);
});

/*
 * TabBar: its tabs pick a panel. The markup has every panel (React's renders the picked one), each after the tab list
 * in order, the others hidden. Arrow keys move between tabs; the gradient bar slides under the picked one.
 */
define('tab-bar', (box) => {
  const list = box.querySelector('[role="tablist"]');
  if (!list) return;
  const tabs = [ ...list.querySelectorAll(':scope > [role="tab"]') ];
  const panels = [ ...box.querySelectorAll(':scope > [role="tabpanel"]') ];
  const bar = list.nextElementSibling;
  let active = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
  const pick = (i) => {
    active = i;
    tabs.forEach((t, n) => {
      const on = n === i;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      t.classList.toggle('text-primary', on);
      t.classList.toggle('fw-bold', on);
      t.classList.toggle('opacity-75', !on);
    });
    panels.forEach((p, n) => { p.hidden = n !== i; });
    if (bar) bar.style.setProperty('--code-tab-index', i);
  };
  pick(active);
  return all([
    ...tabs.map((t, i) => listen(t, 'click', () => pick(i))),
    listen(list, 'keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      pick((active + step + tabs.length) % tabs.length);
      tabs[active].focus();
    }),
  ]);
});

// CodeTabs: the value per language is announced on each edit (core/code-tabs.js).
defineLazy('code-tabs', () => import('./code-tabs').then(({ codeTabs }) => codeTabs));

// Inverse mode: the element in the mode opposite its surroundings' (core/inverse-mode.js).
define('inverse-mode', watchInverseMode);

// Typeset: the text inside set the way print sets it (core/typeset.js), once.
define('typeset', (el) => { typesetElement(el); });

// StepBar (widgets/nav.js): the picked step moves; the rest is CSS (core/step-bar.js).
defineLazy('step-bar', () => import('./step-bar').then(({ stepBar }) => stepBar));

// RadialMenu (widgets/nav.js): the ring fans out on open; its positions are set here (core/radial.js).
defineLazy('radial-menu', () => import('./radial').then(({ radialMenu }) => radialMenu));
defineLazy('data-table', () => import('./data-table').then(({ dataTable }) => dataTable));

// Pagination: its page buttons set the current page; the nav's state follows (core/pagination.js, task 030.5).
defineLazy('pagination', () => import('./pagination').then(({ setupPagination }) => setupPagination));
// DateTime: a native <time datetime>; its text is set from the value and data-show, data-time-zone, data-end (core/date-time.js, task 165).
defineLazy('date-time', () => import('./date-time').then(({ setupDateTime }) => setupDateTime));
// Price: the markup the server writes is final; the setup only rewrites an element that carries its data-amount (core/price.js).
defineLazy('price', () => import('./price').then(({ setupPrice }) => setupPrice));
// TagInput: typed text becomes tags, with a hidden input that holds them (core/tag-input.js).
defineLazy('tag-input', () => import('./tag-input').then(({ tagInput }) => tagInput));

/*
 * Map: the Google map (core/maps.js) when the box comes near the screen, so the page doesn't pay for it up front;
 * Google's embed without a key. data-key (or the page's window.marccentMapsKey), data-latitude, data-longitude, data-zoom;
 * data-rows: the places as JSON, one pin each ([{ "latitude", "longitude", "title", "link" }], a field group's rows),
 * clustered unless data-cluster="false", the map fitting them unless data-fit="false"; data-title and data-embed for the
 * fallback. What's in the box until then (a no-script link) stays when nothing draws. A theme change (the mode, the palette, the design style, on <html> or the box's section) recolors it.
 */
defineLazy('map', () => import('./maps').then(({ drawMap, restyleMap }) => (box) => {
    const d = box.dataset;
    let map = null;
    let stopWatching = watchInView(box, async (near) => {
      if (!near || map) return;
      stopWatching();
      stopWatching = null;
      map = await drawMap(box, {
        key: d.key || undefined, center: { lat: Number(d.latitude), lng: Number(d.longitude) }, zoom: Number(d.zoom) || 10,
        rows: parseList(d.rows), // none when it isn't a JSON list (core/maps.js skips a row without a latitude and longitude)
        cluster: d.cluster !== 'false', fit: d.fit !== 'false', embed: d.embed, title: d.title,
      });
    }, '400px');
    const recolor = new MutationObserver(() => requestAnimationFrame(() => map && restyleMap(map)));
    const options = { attributes: true, attributeFilter: [ 'style', 'class', 'data-theme', 'data-design' ] };
    recolor.observe(document.documentElement, options);
    const scope = box.parentElement?.closest('[data-theme], [data-design]');
    if (scope && scope !== document.documentElement) recolor.observe(scope, options);
    return all([ () => stopWatching?.(), () => recolor.disconnect() ]);
}));

// The page scrolled: <html data-scrolled> once it leaves its top, so .solid-on-scroll (utilities.css) turns solid with
// it (the Floating header pattern, PATTERNS.md). One passive listener, started with the engine.
if (typeof window !== 'undefined') watchScrolled((on) => document.documentElement.toggleAttribute('data-scrolled', on));

// The Floating header's height: --header-height on <html>, the .fixed-top bar's, kept current as it changes (its menu
// wraps on a phone, a design style resizes it), so .pad-top-header (utilities.css) clears it. Until then: the token's estimate.
const bar = typeof document !== 'undefined' ? document.querySelector('.fixed-top') : null;
if (bar && typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(() => document.documentElement.style.setProperty('--header-height', `${bar.offsetHeight}px`)).observe(bar);
}
