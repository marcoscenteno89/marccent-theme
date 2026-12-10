/*
 * Pagination (components/ui/pagination.js): its cells are the markup's, as the React one renders them: First, Previous,
 * one per page, Next, Last, the nav's children. A cell with an aria-label is a control; one without is a page. A click
 * on a page or a control moves to it: the current page is marked (aria-current="page"), and First and Previous are
 * disabled on the first page, Next and Last on the last. A move fires marccent:pick (detail: { page }) from the nav.
 */
const setupPagination = (nav) => {
  const cells = [ ...nav.querySelectorAll(':scope > [data-page]') ];
  const pages = cells.filter((cell) => !cell.hasAttribute('aria-label'));
  const control = (label) => cells.find((cell) => cell.getAttribute('aria-label') === label);
  const previous = control('Previous page');
  const next = control('Next page');
  const first = control('First page');
  const last = control('Last page');
  const total = pages.length;
  let current = Math.max(1, Number(pages.find((cell) => cell.getAttribute('aria-current') === 'page')?.dataset.page) || 1);

  const paint = () => {
    pages.forEach((cell) => {
      if (Number(cell.dataset.page) === current) cell.setAttribute('aria-current', 'page');
      else cell.removeAttribute('aria-current');
    });
    previous.dataset.page = current - 1;
    next.dataset.page = current + 1;
    first.disabled = previous.disabled = current === 1;
    last.disabled = next.disabled = current === total;
  };

  const onClick = (e) => {
    const cell = e.target.closest('[data-page]');
    if (!cell || cell.parentElement !== nav || cell.disabled) return;
    current = Number(cell.dataset.page);
    paint();
    nav.dispatchEvent(new CustomEvent('marccent:pick', { detail: { page: current }, bubbles: true }));
  };

  paint();
  nav.addEventListener('click', onClick);
  return () => nav.removeEventListener('click', onClick);
};

export { setupPagination };
