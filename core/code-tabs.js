/*
 * CodeTabs (components/ui/code-tabs.js): a TabBar with one code editor per language (HTML, CSS, JS) and an optional
 * Preview tab. The editors are the Code setup's (core/components.js, define 'code'): an edit there writes the editor's
 * textarea (the form field) and fires its input event. This setup merges that edit into the value, as React's onChange
 * does: the whole { html, css, js } (each language's code, from its editor), announced as marccent:change on the box
 * (detail: the value), bubbling. The tabs are the TabBar's (define 'tab-bar').
 */

const listen = (target, type, fn) => {
  target.addEventListener(type, fn);
  return () => target.removeEventListener(type, fn);
};

// Every language's code now: its editor's textarea (the field, once an editor has opened) or its read-only <pre>.
const valueOf = (box) => Object.fromEntries(
  [ ...box.querySelectorAll('[data-component="code"][data-language]') ].map((editor) => [
    editor.dataset.language,
    editor.querySelector('textarea')?.value ?? editor.querySelector('pre')?.textContent ?? '',
  ]),
);

/*
 * An edit in one language's editor: the value's new code for that language, the others as they are. Edits from
 * anything else inside the box (a Preview, a nested form) are not this component's.
 */
export const codeTabs = (box) => listen(box, 'input', (event) => {
  const editor = event.target.closest?.('[data-component="code"][data-language]');
  if (!editor || !box.contains(editor)) return;
  box.dispatchEvent(new CustomEvent('marccent:change', { detail: valueOf(box), bubbles: true }));
});
