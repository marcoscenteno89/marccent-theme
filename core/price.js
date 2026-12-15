/*
 * Price (components/ui/price.js, removed by task 164) in plain JS. The same markup the React component renders (markup/reference.json,
 * "price"): an amount in any currency and locale (Intl), its cents raised and small, a sign after it on the line,
 * a period after it (/mo), and an old price struck through before it. Screen readers hear it whole.
 *
 * renderPrice(fields) returns that markup as a string, so a page can build it. The server writes it already (no
 * script needed), and the markup engine's setup (data-component="price") only writes it again when the element
 * carries its fields as data-amount, data-currency, data-locale, data-per and data-was.
 */

const ROW = 'd-inline-grid auto-cols gap-0 items-start';
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const escape = (text) => String(text).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// The amount's parts: the sign before it and the cents small at the top, a sign after it small on the line.
const amountHtml = (parts) => parts.map((p, i) => {
  if (p.type === 'decimal') return '';
  if (p.type === 'fraction') return `<span class="fs-50">${ escape(p.value) }</span>`;
  if (p.type === 'currency') return `<span class="fs-50${ i > 0 ? ' self-end' : '' }">${ escape(p.value) }</span>`;
  return escape(p.value);
}).join('');

/**
 * renderPrice: the Price's inner markup (what sits inside its element).
 * @param {Object} fields
 * @param {number} fields.amount
 * @param {string} [fields.currency='USD'] - An ISO code.
 * @param {string} [fields.locale='en-US']
 * @param {string} [fields.per] - The period, after a slash: "mo", "yr".
 * @param {number | null} [fields.was] - The old price, struck through.
 * @returns {string}
 */
const priceInner = ({ amount, currency = 'USD', locale = 'en-US', per, was }) => {
  const format = (n) => new Intl.NumberFormat(locale, { style: 'currency', currency, ...(Number.isInteger(n) && { minimumFractionDigits: 0 }) });
  const said = [ format(amount).format(amount), per && `per ${ per }`, was != null && `was ${ format(was).format(was) }` ].filter(Boolean).join(', ');
  const old = was != null ? `<s class="${ ROW } fs-50 text-muted" aria-hidden="true">${ amountHtml(format(was).formatToParts(was)) }</s>` : '';
  const period = per ? `<span class="fs-50 text-muted self-end">/${ escape(per) }</span>` : '';
  return `<span class="visually-hidden">${ escape(said) }</span>${ old }<span class="${ ROW }" aria-hidden="true">${ amountHtml(format(amount).formatToParts(amount)) }${ period }</span>`;
};

/**
 * renderPrice: the whole Price element, as markup.
 * @param {Object} fields - As priceInner.
 * @returns {string}
 */
const renderPrice = (fields) => `<span data-component="price" class="d-inline-grid auto-cols gap-x-sm items-end nums-tabular">${ priceInner(fields) }</span>`;

/**
 * setupPrice: the markup engine's setup for data-component="price". An element without data-amount is already
 * written by the server and is left as it is.
 * @param {HTMLElement} el
 */
const setupPrice = (el) => {
  if (el.dataset.amount === undefined) return;
  el.innerHTML = priceInner({
    amount: Number(el.dataset.amount),
    currency: el.dataset.currency || undefined,
    locale: el.dataset.locale || undefined,
    per: el.dataset.per || undefined,
    was: el.dataset.was !== undefined ? Number(el.dataset.was) : null,
  });
};

export { renderPrice, priceInner, setupPrice };
