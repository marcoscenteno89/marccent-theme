/*
 * Contact (components/ui/contact.js): a phone or email link's href is made from its value (data-value): a phone's digits
 * (and a leading +) as tel:, an email trimmed as mailto:. The address kind has no link, so it is left alone.
 */
const setupContact = (el) => {
  const { kind, value } = el.dataset;
  if (el.tagName !== 'A' || value == null) return;
  el.href = kind === 'phone' ? `tel:${value.replace(/(?!^\+)[^\d]/g, '')}` : `mailto:${value.trim()}`;
};

export { setupContact };
