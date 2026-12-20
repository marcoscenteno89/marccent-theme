// The theme toggles (components/theme/toggles.js, removed by task 161) in plain JS: rainbow, mode (light / dark), glass and reset, each its own
// setup on its own element (data-component: rainbow-toggle, mode-toggle, glass-toggle, theme-reset; data-scope: "site",
// the default, or an element's id). The markup and classes are the React components'.
import { SITE } from '../lib/singleton';
import { themeView } from './theme-view';

// The mode toggle's label: the mode it switches to (dark while light is on, and the reverse). Exported for the test.
export const modeLabel = (isDark) => (isDark ? 'Light' : 'Dark');

// The glass toggle's own look, copied from the React GLASS object (components/theme/toggles.js, removed by task 161).
const GLASS = 'background:radial-gradient(120% 90% at 25% 0%, rgb(255 255 255 / .45), transparent 55%), '
  + 'linear-gradient(135deg, color-mix(in srgb, var(--light) 25%, transparent), color-mix(in srgb, var(--light) 5%, transparent));'
  + '-webkit-backdrop-filter:blur(10px) saturate(180%);backdrop-filter:blur(10px) saturate(180%);'
  + 'border-color:color-mix(in srgb, var(--light) 50%, transparent);'
  + 'box-shadow:inset 0 1px 0 rgb(255 255 255 / .7), inset 0 -1px 1px rgb(0 0 0 / .15), 0 6px 18px rgb(0 0 0 / .25);'
  + 'color:var(--body-color);'
  + '--hover-from:color-mix(in srgb, var(--light) 30%, transparent);--hover-to:color-mix(in srgb, var(--primary) 30%, transparent)';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// A button's classes: its base, then the element's own class (data-class: "hover-expand" in the editors), as the React className prop.
const buttonClass = (extra, base = 'btn') => (extra ? `${base} ${esc(extra)}` : base);

// A ToggleButton (components/ui/toggle-button.js): a pressed toggle; its icon and the data attributes its setup reads.
const toggleButton = ({ name, icon, activeIcon, on, label, className = 'btn', style, disabled, title }) => {
  const shown = on ? activeIcon : icon;
  return `<button type="button" class="${esc(className)}" data-component="toggle-button" data-name="${esc(name)}"`
    + ` data-icon="${esc(icon)}" data-active-icon="${esc(activeIcon)}" aria-pressed="${on}"`
    + ` aria-label="${esc(label)}" title="${esc(title ?? label)}"${style ? ` style="${esc(style)}"` : ''}${disabled ? ' disabled=""' : ''}>`
    + `<i data-component="icon" class="fa-solid fa-${esc(shown)} btn-icon" aria-hidden="true"></i><span class="btn-text">${esc(label)}</span></button>`;
};

// ThemeReset's button: back to where the scope started.
const resetButton = (title, extra = '') => '<button type="button" class="' + buttonClass(extra) + '" data-component="button" data-name="theme-reset"'
  + ` title="${esc(title)}"><i data-component="icon" class="fa-solid fa-rotate-left btn-icon" aria-hidden="true"></i><span class="btn-text">Reset</span></button>`;

// Each toggle: the button it shows from the theme as the scope sees it, and what a press changes.
const KINDS = {
  'rainbow-toggle': {
    html: ({ theme, extra }) => toggleButton({ name: 'rainbow', icon: 'wand-magic', activeIcon: 'wand-magic-sparkles', on: !!theme.rainbow, label: 'Rainbow mode', className: buttonClass(extra) }),
    press: (view, on) => view.update({ rainbow: on }),
  },
  'mode-toggle': {
    html: ({ theme, extra }) => {
      const isDark = !!theme.value('isDark');
      return toggleButton({ name: 'mode', icon: 'moon', activeIcon: 'sun', on: isDark, label: modeLabel(isDark), title: 'Dark',
        className: `btn ${isDark ? 'light' : 'dark'}${extra ? ` ${esc(extra)}` : ''}` });
    },
    press: (view, on) => view.update({ isDark: on }),
  },
  'glass-toggle': {
    html: ({ theme, builtIn, extra }) => toggleButton({ name: 'glass', icon: 'glass-water', activeIcon: 'glass-water-droplet', on: !builtIn && !!theme.value('glass'),
      label: 'Glass', className: buttonClass(extra), style: GLASS, disabled: builtIn, title: builtIn ? 'Glass is built into this theme' : 'Glass' }),
    press: (view, on) => view.update({ glass: on }),
  },
  'theme-reset': {
    html: ({ view, extra }) => resetButton(view.theme.scopeId === SITE ? 'Put the whole site back to the default theme' : 'Put this section back to the site theme', extra),
    press: (view) => view.reset(),
  },
};

// The glass toggle is off when the design style is glass already: it sets --theme-glass: 1 on the scope's element.
const readBuiltIn = (scopeId) => {
  const el = document.getElementById(scopeId) ?? document.documentElement;
  return getComputedStyle(el).getPropertyValue('--theme-glass').trim() === '1';
};

const setupToggle = (root) => {
  const kind = KINDS[root.dataset.component];
  const scope = root.dataset.scope || 'site';
  let view = null;
  let gone = false;
  let builtIn = false;
  let frame = 0;
  let unsubscribe = () => {};

  const render = () => {
    if (!view || gone) return;
    root.innerHTML = kind.html({ view, theme: view.theme, builtIn, extra: root.dataset.class ?? '' });
  };

  // The glass toggle reads the design style after a frame, as the React component does; it re-renders only on a change.
  const checkBuiltIn = () => {
    if (kind !== KINDS['glass-toggle'] || gone) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const now = readBuiltIn(view.theme.scopeId);
      if (now !== builtIn) { builtIn = now; render(); }
    });
  };

  // A toggle button's press: the toggle-button setup has flipped it, and its detail is the new state, which the
  // setting takes (an off press turns the setting off, as the React ToggleButton's onToggle does).
  const onToggle = (event) => {
    if (!view || !event.target.closest('[data-name]')) return;
    kind.press(view, event.detail);
  };
  const onClick = (event) => {
    if (!view || kind !== KINDS['theme-reset'] || !event.target.closest('[data-name="theme-reset"]')) return;
    kind.press(view);
  };
  root.addEventListener('marccent:toggle', onToggle);
  root.addEventListener('click', onClick);

  themeView(scope === 'site' ? SITE : scope).then((v) => {
    if (gone) return;
    view = v;
    unsubscribe = view.theme.subscribe(() => { render(); checkBuiltIn(); });
    render();
    checkBuiltIn();
  });

  return () => {
    gone = true;
    unsubscribe();
    cancelAnimationFrame(frame);
    root.removeEventListener('marccent:toggle', onToggle);
    root.removeEventListener('click', onClick);
  };
};

export { setupToggle as setupRainbowToggle, setupToggle as setupModeToggle, setupToggle as setupGlassToggle, setupToggle as setupThemeReset };
