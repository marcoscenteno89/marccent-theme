// The theme for one scope, in plain JS: what components/theme/hoc.js's withTheme gives a React component, with no React.
import { themeSI, SITE } from '../lib/singleton';
import { toastSI } from './toasts';

// The theme's messages go to the site's toasts, as ThemeProvider's default notify does (lib/context.js).
const notify = (msg, tone) => toastSI.add(msg, tone);

/**
 * themeView: the saved theme as one scope sees it, with update and reset for that scope. Each one shows the same
 * message withTheme shows: 'Theme updated' / 'Section updated', 'Theme reset to the defaults' / 'Section reset to the
 * site theme'. The theme loads once (themeSI), so this waits for it.
 * @param {string} [scopeId=SITE] - SITE for the whole site, or an element's id on the page.
 * @param {string} [path] - The page's path (elements' own themes are saved per page). Defaults to location.pathname.
 * @returns {Promise<{ theme: Object, update: (obj: Object) => void, reset: () => void, notify: (msg: string, tone?: string) => void }>}
 *   theme: the Theme as this scope sees it (Theme.scoped); notify: the site's toasts, for a component's own messages.
 */
const themeView = async (scopeId = SITE, path = typeof location === 'undefined' ? '/' : location.pathname) => {
  const base = await themeSI();
  const theme = base.scoped(scopeId, path);
  const what = scopeId === SITE ? 'Theme' : 'Section';
  return {
    theme,
    update: (obj) => { theme.update(obj); notify(`${what} updated`); },
    reset: () => { theme.reset(); notify(scopeId === SITE ? 'Theme reset to the defaults' : 'Section reset to the site theme', 'success'); },
    notify,
  };
};

export { themeView };
