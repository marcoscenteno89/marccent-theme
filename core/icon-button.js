/*
 * iconButton: a button that shows only an icon, the one shape the calendar, the toast, the tag input and the file drop share.
 * Each caller passes its own classes. A .btn button gets a btn-icon icon (the theme's icon style for .btn); any other gets a plain icon.
 */
import { make } from './make';
import { cx } from '../lib/cx';

/**
 * @param {{ icon: string, label?: string, className?: string, onClick?: (event: Event) => void }} options
 *   icon: the Font Awesome name without "fa-" (e.g. 'xmark'); label: the accessible name (aria-label), left out when missing;
 *   className: the button's classes; onClick: called on each click.
 * @returns {HTMLButtonElement}
 */
export const iconButton = ({ icon, label, className, onClick }) => {
  const button = make('button', className, { type: 'button', 'data-component': 'button', 'aria-label': label });
  button.append(make('i', cx(`fa-solid fa-${icon}`, button.classList.contains('btn') && 'btn-icon'), { 'aria-hidden': 'true', 'data-component': 'icon' }));
  if (onClick) button.addEventListener('click', onClick);
  return button;
};
