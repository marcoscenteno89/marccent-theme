/*
 * removableList: a list whose rows each end in a remove button, shared by the file drop and the tag input. The
 * helper only draws; the caller keeps the items and draws again with the ones left.
 */
import { make } from './make';
import { iconButton } from './icon-button';

/**
 * Draws one <li> per item into `list` (replacing its rows). Each row holds what render(item) returns (a node or an array
 * of nodes), then an icon button (iconButton, icon "xmark", aria-label "Remove <label(item)>") that calls
 * onRemove(item, index).
 * @template T
 * @param {HTMLElement} list
 * @param {T[]} items
 * @param {{ render: (item: T) => Node | Node[], label?: (item: T) => string, onRemove: (item: T, index: number) => void,
 *   rowClass?: string, buttonClass?: string, rowAttributes?: (item: T) => Record<string, string | number | boolean | null | undefined> }} options
 *   label: the name a remove button says (default: String(item)); rowClass and buttonClass: the classes of each row and
 *   its button (the file drop's by default); rowAttributes: the attributes each row gets (none by default).
 * @returns {HTMLElement} the list
 */
export const removableList = (list, items, {
  render,
  label = String,
  onRemove,
  rowClass = 'layout-icon bg border round pad-sm',
  buttonClass = 'btn',
  rowAttributes = () => ({}),
}) => {
  list.replaceChildren(...items.map((item, index) => {
    const remove = iconButton({
      icon: 'xmark',
      label: `Remove ${label(item)}`,
      className: buttonClass,
      onClick: () => onRemove(item, index),
    });
    const row = make('li', rowClass, rowAttributes(item));
    row.append(...[ render(item) ].flat(), remove);
    return row;
  }));
  return list;
};
