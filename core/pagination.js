/*
 * Pagination (the React Pagination, removed by #1213) on its server-rendered markup: first, previous, one button per page, next,
 * last. A click on a [data-page] button that isn't disabled sets the current page to its value. Only the buttons'
 * state changes (data-page, disabled, aria-current, --cols); the nav is not re-rendered. A data table's pager
 * (core/data-table.js) draws its buttons with drawPagination and wires them with wirePagination itself, so the engine
 * leaves navs inside a data table alone (setupPagination), or the nav would be wired twice.
 * Says the page with a marccent:page event (detail: the page, bubbles from the nav), as Toggle button says its state.
 */

// One Pagination button, the markup the server renders: a label (First, Previous, Next, Last) or the page number.
const pageButton = (page, text, { label, disabled, current }) => {
  const button = document.createElement('button');
  button.className = 'btn-plain col-center w-100 h-100 pad-y-control pad-x-xs text-primary hover-muted tint-current';
  button.type = 'button';
  button.setAttribute('data-component', 'button');
  button.setAttribute('data-name', label ?? page);
  if (label) button.setAttribute('aria-label', label);
  if (page === current && !label) button.setAttribute('aria-current', 'page');
  button.disabled = disabled;
  button.dataset.page = page;
  button.textContent = text;
  return button;
};

/**
 * drawPagination: replaces a nav's buttons for a page count and the current page: first, previous, one per page, next,
 * last (the server's markup). Draws only; it says nothing (wirePagination says the page on a click).
 * @param {HTMLElement} nav - [data-component="pagination"].
 * @param {number} pages - At least 1.
 * @param {number} page - From 1 to pages.
 */
const drawPagination = (nav, pages, page) => {
  const state = { current: page };
  nav.replaceChildren(
    pageButton(1, '«', { ...state, label: 'First page', disabled: page === 1 }),
    pageButton(page - 1, '‹', { ...state, label: 'Previous page', disabled: page === 1 }),
    ...Array.from({ length: pages }, (_, i) => pageButton(i + 1, String(i + 1), state)),
    pageButton(page + 1, '›', { ...state, label: 'Next page', disabled: page === pages }),
    pageButton(pages, '»', { ...state, label: 'Last page', disabled: page === pages }),
  );
  nav.style.setProperty('--cols', pages + 4);
};

/**
 * wirePagination: the clicks and the state of a nav's buttons (the Pagination behavior, for any nav, a data table's
 * included). Returns a function that stops.
 * @param {HTMLElement} nav - [data-component="pagination"].
 * @returns {() => void} Stops listening.
 */
const wirePagination = (nav) => {
  // The numbered buttons: the ones without an aria-label (First, Previous, Next and Last have one).
  const numbered = () => [ ...nav.querySelectorAll('button[data-page]:not([aria-label])') ];
  const ends = () => {
    const labelled = (label) => nav.querySelector(`button[aria-label="${label}"]`);
    return { first: labelled('First page'), prev: labelled('Previous page'), next: labelled('Next page'), last: labelled('Last page') };
  };

  // Sets the current page: each button's value and state follows from it (the same rule as the React component).
  const show = (page) => {
    const cells = numbered();
    const pages = cells.length;
    const { first, prev, next, last } = ends();
    const atStart = page === 1;
    const atEnd = page === pages;
    cells.forEach((btn) => {
      const on = Number(btn.dataset.page) === page;
      if (on) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    if (first) { first.dataset.page = 1; first.disabled = atStart; }
    if (prev) { prev.dataset.page = page - 1; prev.disabled = atStart; }
    if (next) { next.dataset.page = page + 1; next.disabled = atEnd; }
    if (last) { last.dataset.page = pages; last.disabled = atEnd; }
    nav.style.setProperty('--cols', nav.querySelectorAll('[data-page]').length);
    nav.dispatchEvent(new CustomEvent('marccent:page', { detail: page, bubbles: true }));
  };

  const onClick = (e) => {
    const btn = e.target.closest('[data-page]');
    if (!btn || !nav.contains(btn) || btn.disabled) return;
    show(Number(btn.dataset.page));
  };
  nav.addEventListener('click', onClick);
  return () => nav.removeEventListener('click', onClick);
};

/**
 * setupPagination: the engine's setup for a [data-component="pagination"] nav. A nav inside a data table is left
 * alone: the data table wires its own pager (wirePagination).
 * @param {HTMLElement} nav
 * @returns {(() => void) | undefined} Stops listening.
 */
const setupPagination = (nav) => {
  if (nav.closest('[data-component~="data-table"]')) return;
  return wirePagination(nav);
};

export { setupPagination, drawPagination, wirePagination };
