/*
 * Contact, in plain JS: the setup for data-component="contact" (components/ui/contact.js, removed by task 166) on its server-rendered markup.
 * The reference markup (markup/reference.json) has no kind or value attribute: the kind is the link's href scheme
 * (tel: or mailto:), and the value is what follows it. So the setup rewrites an <a>'s href to the same form the
 * component builds: tel: plus the digits (a leading + kept), mailto: plus the trimmed address. An <address> is left
 * alone, and so is any link whose href has neither scheme.
 */

// The phone link's digits: every non-digit removed, except a leading +.
export const phoneDigits = (value) => value.replace(/(?!^\+)[^\d]/g, '');

// The href the component builds for a link's current href, or undefined when it isn't a phone or email link.
export const contactHref = (href) => {
  if (href.startsWith('tel:')) return `tel:${phoneDigits(href.slice(4).trim())}`;
  if (href.startsWith('mailto:')) return `mailto:${href.slice(7).trim()}`;
  return undefined;
};

/**
 * watchContact: rewrites a phone or email link's href to the form Contact builds. Runs once per element; returns
 * nothing (no timers or listeners to stop).
 * @param {HTMLElement} el
 */
const watchContact = (el) => {
  if (el.tagName !== 'A') return;
  const href = el.getAttribute('href') ?? '';
  const next = contactHref(href);
  if (next !== undefined && next !== href) el.setAttribute('href', next);
};

export { watchContact };
