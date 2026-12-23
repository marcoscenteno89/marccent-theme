/*
 * Pagination (the React Pagination, removed by #1213) on its server-rendered markup: first, previous, one button per page, next,
 * last. A click on a [data-page] button that isn't disabled sets the current page to its value. Only the buttons'
 * state changes (data-page, disabled, aria-current, --cols); the nav is not re-rendered. A data table's pager
 * (core/data-table.js) has its own setup, so this one leaves navs inside a data table alone.
 * Says the page with a marccent:page event (detail: the page, bubbles from the nav), as Toggle button says its state.
 * @param {HTMLElement} nav - [data-component="pagination"].
 * @returns {() => void} Stops listening.
 */
const setupPagination = (nav) => {
  if (nav.closest('[data-component~="data-table"]')) return;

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

export { setupPagination };
