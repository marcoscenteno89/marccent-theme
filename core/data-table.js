/*
 * DataTable's rules (components/ui/data-table.js), shared with the plain-JS engine: filter, sort and page rows. The
 * engine's setup (dataTable, below) does the same to a server-rendered <table>, moving its <tr>s instead of data.
 * Its pager is a Pagination (core/pagination.js): that draws the buttons and says the page; this keeps the rows.
 */
import { listen } from './listen';
import { drawPagination, wirePagination } from './pagination';

// A cell value as a number when it reads as one ("12", "-3.5"), else null.
const asNumber = (value) => {
  if (typeof value === 'number') {
    return value;
  }
  const text = String(value ?? '').trim();
  if (text === '') {
    return null;
  }
  const n = Number(text);
  return Number.isFinite(n) ? n : null;
};

/**
 * compareValues: numbers as numbers, the rest as text in the reader's language, digits read as numbers inside text
 * ("item 2" before "item 10"), case ignored. Empty values sort last.
 */
const compareValues = (a, b) => {
  const emptyA = a === null || a === undefined || a === '';
  const emptyB = b === null || b === undefined || b === '';
  if (emptyA || emptyB) {
    return emptyA - emptyB;
  }
  const x = asNumber(a);
  const y = asNumber(b);
  if (x !== null && y !== null) {
    return x - y;
  }
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
};

/**
 * nextSort: a header click's new sort. The same column goes ascending → descending → unsorted; another column
 * starts ascending.
 * @param {{ key: string, dir: 'asc'|'desc' } | null} sort
 * @param {string} key
 */
const nextSort = (sort, key) => {
  if (sort?.key !== key) {
    return { key, dir: 'asc' };
  }
  if (sort.dir === 'asc') {
    return { key, dir: 'desc' };
  }
  return null;
};

// aria-sort for a column: what screen readers announce on its header.
const ariaSort = (sort, key) => {
  if (sort?.key !== key) {
    return undefined;
  }
  return sort.dir === 'asc' ? 'ascending' : 'descending';
};

// The header's icon for a column's sort state.
const sortIcon = (sort, key) => {
  if (sort?.key !== key) {
    return 'sort';
  }
  return sort.dir === 'asc' ? 'sort-up' : 'sort-down';
};

/**
 * tableRows: the rows matching the filter, in the sort's order (a copy; rows is left alone).
 * @param {any[]} rows
 * @param {Object} opts
 * @param {string} [opts.query] - Text to look for, in any cell; case ignored.
 * @param {(row: any, key: string) => any} opts.value - A row's value for a column.
 * @param {string[]} opts.keys - The columns the filter searches.
 * @param {{ key: string, dir: 'asc'|'desc' } | null} [opts.sort]
 */
const tableRows = (rows, { query = '', value, keys, sort }) => {
  let out = [ ...rows ];
  const q = query.trim().toLowerCase();
  if (q) {
    out = out.filter((row) => keys.some((key) => String(value(row, key) ?? '').toLowerCase().includes(q)));
  }
  if (sort) {
    const sign = sort.dir === 'desc' ? -1 : 1;
    // Stable: rows that tie keep their order.
    out.sort((a, b) => sign * compareValues(value(a, sort.key), value(b, sort.key)));
  }
  return out;
};

// "Showing 11–20 of 42": the status line under the table.
const rangeText = (page, pageSize, total) => {
  if (!total) {
    return 'No matching rows';
  }
  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);
  return `Showing ${first}–${last} of ${total}`;
};

// A new element with classes, text and attributes.
const make = (tag, className, attrs = {}) => {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  for (const [ name, val ] of Object.entries(attrs)) {
    if (val !== undefined && val !== false) {
      node.setAttribute(name, val);
    }
  }
  return node;
};

// A cell's value for the filter and the sort: its data-value, else its text.
const cellValue = (row, key) => {
  const cell = row.cells[Number(key)];
  return cell?.dataset.value ?? cell?.textContent.trim();
};

/**
 * readTable: the parts of a server-rendered DataTable the engine works on: its table, body, headers and rows, the
 * filter input, the status line, the page size and the columns' keys. Null when the table has no body.
 * @param {HTMLElement} root
 */
const readTable = (root) => {
  const table = root.querySelector('table');
  const body = table?.tBodies[0];
  if (!body) {
    return null;
  }
  const headers = [ ...table.tHead.rows[0].cells ];
  return {
    table,
    body,
    headers,
    rows: [ ...body.rows ],
    keys: headers.map((_, i) => String(i)),
    value: cellValue,
    search: root.querySelector('input[type="search"]'),
    status: root.querySelector('[aria-live]'),
    pageSize: Number(root.dataset.pageSize) || 0,
  };
};

/**
 * mountPager: the pager (a Pagination nav) placed above the status line, when the table pages its rows. Returns the
 * nav and the function that stops its wiring. Without a page size the nav is never placed.
 * @param {HTMLElement} root
 * @param {HTMLElement | null} status
 * @param {number} pageSize
 */
const mountPager = (root, status, pageSize) => {
  const pager = make('nav', 'pagination grid fixed gap-0 divide border round', { 'data-component': 'pagination', 'aria-label': 'Pages' });
  if (!pageSize) {
    return { pager, stop: () => {} };
  }
  root.insertBefore(pager, status);
  return { pager, stop: wirePagination(pager) };
};

/**
 * drawHeaders: each sortable header's aria-sort and icon for the current sort.
 * @param {HTMLTableCellElement[]} headers
 * @param {{ key: string, dir: 'asc'|'desc' } | null} sort
 */
const drawHeaders = (headers, sort) => {
  headers.forEach((th, i) => {
    const icon = th.querySelector('[data-sort] .fa-solid');
    if (!icon) {
      return;
    }
    const sorted = ariaSort(sort, String(i));
    if (sorted) {
      th.setAttribute('aria-sort', sorted);
    } else {
      th.removeAttribute('aria-sort');
    }
    icon.className = `fa-solid fa-${sortIcon(sort, String(i))}${sorted ? '' : ' opacity-50'}`;
    icon.parentElement.classList.toggle('text-primary', !!sorted);
  });
};

/**
 * drawRows: the body shows one page of the filtered, sorted rows; the pager shows the pages; the status line says the
 * range. Returns the page shown: the last page when the one asked for no longer exists.
 * @param {ReturnType<typeof readTable>} view
 * @param {HTMLElement} pager
 * @param {{ sort: object | null, page: number }} state
 */
const drawRows = (view, pager, { sort, page }) => {
  const { body, rows, keys, value, search, status, pageSize } = view;
  const shown = tableRows(rows, { query: search?.value ?? '', value, keys, sort });
  const size = pageSize || shown.length || 1;
  const pages = Math.max(1, Math.ceil(shown.length / size));
  const current = Math.min(page, pages);
  body.replaceChildren(...shown.slice((current - 1) * size, current * size));
  if (pageSize) {
    pager.hidden = pages < 2;
    drawPagination(pager, pages, current);
  }
  if (status) {
    status.textContent = rangeText(current, size, shown.length);
  }
  return current;
};

/**
 * dataTable: DataTable's behavior on its server-rendered markup, for the plain-JS engine: a
 * [data-component="data-table"] holding a <table class="table"> whose sortable headers hold a [data-sort] button (the
 * column's position is the key), and optionally an <input type="search"> (filters the rows), data-page-size on the
 * root (pages them) and an [aria-live] status line. A cell sorts by its data-value, else its text. Returns a
 * function that stops.
 * @param {HTMLElement} root
 * @returns {() => void}
 */
const dataTable = (root) => {
  const view = readTable(root);
  if (!view) {
    return () => {};
  }
  const { table, body, headers, rows, search } = view;
  const { pager, stop: stopPager } = mountPager(root, view.status, view.pageSize);
  let sort = null;
  let page = 1;
  const draw = () => {
    page = drawRows(view, pager, { sort, page });
    drawHeaders(headers, sort);
  };
  // A click on a header's sort button: the column's position is the key.
  const click = (e) => {
    const button = e.target.closest('[data-sort]');
    if (button) {
      sort = nextSort(sort, String(headers.indexOf(button.closest('th'))));
      draw();
    }
  };
  // The pager says the page it went to (marccent:page, from wirePagination).
  const turn = (e) => {
    page = e.detail;
    draw();
  };
  const filter = () => {
    page = 1;
    draw();
  };
  const stops = [ listen(table.tHead, 'click', click), listen(pager, 'marccent:page', turn) ];
  if (search) {
    stops.push(listen(search, 'input', filter));
  }
  draw();
  return () => {
    stops.forEach((stop) => stop());
    stopPager();
    pager.remove();
    body.replaceChildren(...rows);
  };
};

export { dataTable, tableRows, compareValues, nextSort, ariaSort, sortIcon, rangeText, cellValue, readTable, mountPager, drawHeaders, drawRows };
