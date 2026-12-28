/*
 * Overlay, menu and navigation renderers for scripts/markup.mjs: the HTML the React components (components/ui/menu.js,
 * modal.js, accordion.js (removed by task 141), popover.js, alert.js (removed by task 142), toggle-button.js, widgets/nav.js, widgets/sidebar.js) render on the
 * server, as plain strings, with the post-processing markup.mjs applies: ids are id-1, id-2… in order, the popover
 * target is the popovertarget attribute. Each function takes a case's fields (markup/cases.json) and returns its HTML.
 * Imports only lib/util/escape.js (esc): no React, no components.
 */

import { esc } from '../../lib/util/escape.js';
import { tabStrip } from './tabs.mjs';

// An attribute, as React writes it: left out when there's no value.
const attr = (name, value) => value === undefined || value === null || value === false ? '' : ` ${name}="${esc(value)}"`;

// Joins class names, skipping falsy ones (components/lib/cx.js).
const cx = (...classes) => classes.filter(Boolean).join(' ');

// Font Awesome classes as <Icon name family className> writes them (the React Icon, removed by #1213).
const icon = (name, { family = 'fa-solid', className } = {}) => {
  const classes = [ family, name && `fa-${name}`, className ].filter(Boolean).join(' ');
  return `<i data-component="icon" class="${esc(classes)}" aria-hidden="true"></i>`;
};

// A Dock or step bar's glyph: a name ("house") or full classes ("fa-brands fa-github") (nav.js, Button's icon rule).
const glyph = (name) => name.startsWith('fa-')
  ? `<i data-component="icon" class="${esc(name)}" aria-hidden="true"></i>`
  : icon(name);

// The Close ✕ of a dialog's header (ModalPanel and Drawer: Button icon="xmark" aria-label="Close" data-close).
const closeIcon = () => '<button type="button" class="btn" data-component="button" aria-label="Close" data-close="true">'
  + `${icon('xmark', { className: 'btn-icon' })}</button>`;

// The labeled Close of a dialog's footer (Button with the children "Close").
const closeLabeled = (className) => `<button type="button" class="${esc(cx('btn', className))}" aria-label="Close" title="Close" data-component="button" data-close="true">`
  + `${icon('xmark', { className: 'btn-icon' })}<span class="btn-text">Close</span></button>`;

// --- Menu (components/ui/menu.js) -------------------------------------------------------------------------------------

// One link of a menu: its icon as the class it's given, its name (or only its icon, when iconOnly).
const menuLink = (item, iconOnly, className) => {
  const label = iconOnly ? item.label ?? item.name : undefined;
  const title = iconOnly ? item.name : undefined;
  const external = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
  const iconHtml = item.icon ? `<i class="${esc(item.icon)}" aria-hidden="true"></i>` : '';
  let text = '';
  if (!iconOnly) {
    text = item.description
      ? `<span class="menu-link-text d-grid"><span>${esc(item.name)}</span><small class="opacity-75">${esc(item.description)}</small></span>`
      : `<span class="text-truncate">${esc(item.name)}</span>`;
  }
  return `<a data-component="menu-link"${attr('href', item.href)} class="${esc(cx('menu-link inline-row', className, item.className))}"`
    + `${attr('aria-label', label)}${attr('title', title)}${external}>${iconHtml}${text}</a>`;
};

// A dropdown (a <details>); sub: it sits in another dropdown's panel. Its children render the same way.
const menuDropdown = (item, { sub = false, className, panelClassName, linkClassName }) => {
  const classes = cx('menu-dropdown position-relative', sub && 'menu-sub', item.columns > 1 && 'menu-mega', className, item.className);
  const iconHtml = item.icon ? `<i class="${esc(item.icon)}" aria-hidden="true"></i>` : '';
  const style = item.columns > 1 ? ` style="--cols:${item.columns}"` : '';
  const children = item.children.map((child) => child.children
    ? menuDropdown(child, { sub: true, className, panelClassName, linkClassName })
    : menuLink(child, false, linkClassName)).join('');
  return `<details data-component="menu-dropdown" class="${esc(classes)}">`
    + `<summary class="${esc(cx('menu-link inline-row caret', linkClassName))}">${iconHtml}<span class="text-truncate">${esc(item.name)}</span></summary>`
    + `<div class="${esc(cx('menu-panel bg border round shadow pad grid cols-1 gap-sm', panelClassName))}"${style}>${children}</div></details>`;
};

// The <nav> of a menu. fixed (the default) gets one column per item (--cols); any other layout sets its own.
const menuNav = ({ items, label, iconOnly = false, className, layout = 'fixed', gap = 'gap-sm' }) => {
  const style = /\bfixed\b/.test(layout) ? ` style="--cols:${items.length}"` : '';
  const links = items.map((item) => item.children ? menuDropdown(item, { className: undefined })
    : menuLink(item, iconOnly, undefined)).join('');
  return `<nav data-component="menu" class="${esc(cx('menu grid', gap, layout, className))}"${style} aria-label="${esc(label)}">${links}</nav>`;
};

// Menu: a plain nav, or (fold) a menu button whose panel holds the nav (ToggleButton's panel, fold: the toggle-fold box).
const menu = (f) => {
  const layout = f.layout || undefined;
  if (!f.fold) return menuNav({ items: f.items, label: f.label, iconOnly: f.iconOnly, layout });
  const id = 'id-1';
  // The fold's nav gets its own name ("Main menu"), not the plain nav's: two navs named "Main" on one page fail axe's landmark-unique (#1014).
  const nav = menuNav({ items: f.items, label: `${f.label} menu`, iconOnly: f.iconOnly, layout, className: 'menu-fold' });
  return '<div class="toggle-fold">'
    + `<button type="button" class="btn menu-fold-toggle" data-component="toggle-button" data-icon="bars" data-active-icon="xmark" aria-expanded="false" aria-controls="${id}" aria-label="${esc(`${f.label} menu`)}" id="${id}-toggle" popovertarget="${id}">`
    + `${icon('bars', { className: 'btn-icon' })}</button>`
    + `<div id="${id}" data-component="toggle-panel" popover="auto" role="group" aria-label="${esc(`${f.label} menu`)}" class="toggle-panel bg border round shadow pad-sm">${nav}</div></div>`;
};

// --- Modal and Drawer (components/ui/modal.js, removed by task 129) ------------------------------------------------------------------------

// Modal: a native dialog, closed (show false), in its default look or the ticket variant (markup/variants.json): the
// dialog takes .variant-ticket, whose mask gives the stub, and its own background fills the stub.
const modal = (f) => {
  const ticket = f.variant === 'ticket';
  const body = ticket
    ? '<div data-component="modal-panel" class="grid cols-1 gap-0">'
      + `<div class="header pad bg-gradient text-center"><h2 id="id-1" class="h4">${esc(f.title)}</h2></div>`
      + `<div class="bg pad-x grid cols-1">${f.content}</div>`
      + `<div class="bg pad grid auto-cols grid-center gap-sm">${closeLabeled('gradient')}</div></div>`
    : '<div data-component="modal-panel" class="grid cols-1 gap-0 divide">'
      + `<div class="header pad"><h2 id="id-1" class="h5">${esc(f.title)}</h2>${closeIcon()}</div>`
      + `<div class="pad grid cols-1">${f.content}</div>`
      + `<div class="grid auto-cols grid-right items-center gap-sm pad">${closeLabeled()}</div></div>`;
  const classes = cx('modal', ticket ? 'bg variant-ticket' : 'bg-page border round shadow');
  return `<dialog data-component="modal" class="${classes}" aria-labelledby="id-1">${body}</dialog>`;
};

// Drawer: the same dialog as a full-height panel from a side (start or end).
const drawer = (f) => {
  const side = f.side ?? 'end';
  const edge = side === 'start' ? 'border-end' : 'border-start';
  return `<dialog data-component="drawer" data-side="${esc(side)}" class="modal drawer bg-page shadow ${edge}" aria-labelledby="id-1">`
    + '<div class="grid cols-1 rows-body gap-0 divide h-100">'
    + `<div class="header pad"><h2 id="id-1" class="h5">${esc(f.title)}</h2>${closeIcon()}</div>`
    + `<div class="pad grid cols-1 grid-top overflow-auto">${f.content}</div></div></dialog>`;
};

// --- Sidebar (components/widgets/sidebar.js) --------------------------------------------------------------------------

// Sidebar: its brand link, its collapse button, then the menu in a column. Under 64rem (sidebar.css) it is a top bar:
// the brand and a menu button, which opens a Drawer (data-opens) holding the same menu. The menu beside it is hidden
// there, and the Drawer is closed (a dialog not open is hidden), so each link is in the accessibility tree once.
const sidebar = (f) => {
  const label = f.label ?? 'Sidebar';
  const brand = f.brand ? `<a href="${esc(f.brand.href)}">${esc(f.brand.name)}</a>` : '';
  // A Toggle button (aria-controls the sidebar; Esc doesn't collapse it): open, its icon is angles-left.
  const collapse = '<button type="button" class="btn" data-component="toggle-button" data-icon="angles-right" data-active-icon="angles-left" '
    + 'data-close-on-escape="false" aria-label="Collapse sidebar" aria-expanded="true" aria-controls="id-1" data-collapse="true">'
    + `${icon('angles-left', { className: 'btn-icon' })}</button>`;
  const menuButton = `<button type="button" class="btn" data-component="button" data-opens="id-2" aria-label="${esc(`${label} menu`)}">`
    + `${icon('bars', { className: 'btn-icon' })}</button>`;
  const nav = menuNav({ items: f.items, label: f.label, layout: 'cols-1', className: 'menu-vertical grid-top' });
  // The Drawer (start side): the same links, named "<label> menu" as the Menu fold's nav is (two navs named alike fail axe).
  const drawer = '<dialog id="id-2" data-component="drawer" data-side="start" class="modal drawer bg-page shadow border-end" aria-labelledby="id-3">'
    + '<div class="grid cols-1 rows-body gap-0 divide h-100">'
    + `<div class="header pad"><h2 id="id-3" class="h5">${esc(label)}</h2>${closeIcon()}</div>`
    + `<div class="pad grid cols-1 grid-top overflow-auto">${menuNav({ items: f.items, label: `${label} menu`, layout: 'cols-1', className: 'menu-vertical grid-top' })}</div></div></dialog>`;
  return `<aside id="id-1" data-component="sidebar" aria-label="${esc(label)}" class="sidebar bg grid cols-1 gap-sm pad-sm">`
    + `<div class="header">${brand}${collapse}${menuButton}</div>${nav}${drawer}</aside>`;
};

// --- Accordion (components/ui/accordion.js, removed by task 141) ---------------------------------------------------------------------------

// Accordion: details rows sharing one name (so opening one closes the others), the default one open.
const accordion = (f) => {
  const defaultOpen = f.open === undefined ? 0 : f.open;
  const items = f.items.map((item, i) => `<details data-component="accordion-item" name="id-1"${i === defaultOpen ? ' open=""' : ''}>`
    + `<summary class="header pad-sm caret hover-muted focus-inset">${esc(item.header)}</summary>`
    + `<div class="pad-sm border-top">${item.content}</div></details>`).join('');
  const classes = cx('accordion grid cols-1 gap-0 divide border round');
  return `<div data-component="accordion" class="${classes}">${items}</div>`;
};

// --- Tooltip, LinkPreview and Popover (popover.js (React, removed by task 131)) ------------------------------------------------------

// The box a tooltip shows, as Tooltip writes it (id and placement; the classes by look).
const tooltipBox = (id, side, classes, content) => `<div id="${id}" role="tooltip" popover="manual" data-component="tooltip" `
  + `data-placement="${esc(side)}" class="${esc(classes)}">${content}</div>`;

const tooltipLook = 'float bg-inverse round fs-sm pad-xs pad-x-sm pe-none shadow-sm';

// Tooltip: a button (the trigger) and its hint.
const tooltip = (f) => {
  const side = f.side ?? 'top';
  return `<button type="button" class="btn-link" id="id-1-anchor" aria-describedby="id-1">${esc(f.trigger)}</button>`
    + tooltipBox('id-1', side, tooltipLook, esc(f.content));
};

// LinkPreview: a link and its card (interactive: the card takes the card look).
const linkPreview = (f) => {
  const side = f.side ?? 'top';
  const text = f.text ? `<span class="fs-sm opacity-75">${esc(f.text)}</span>` : '';
  const card = `<div class="grid cols-1 gap-0"><div class="grid cols-1 gap-sm pad-sm"><strong>${esc(f.title)}</strong>${text}</div></div>`;
  return `<a${attr('href', f.href)} class="touch-target" id="id-1-anchor" aria-describedby="id-1">${esc(f.link)}</a>`
    + tooltipBox('id-1', side, 'float bg border round shadow', card);
};

// Popover: a button that opens a panel beside it (popovertarget names the panel).
const popover = (f) => {
  const side = f.side ?? 'bottom';
  return `<button type="button" class="btn" id="id-1-anchor" popovertarget="id-1">${esc(f.trigger)}</button>`
    + `<div id="id-1" popover="auto" role="group" aria-label="${esc(f.label)}" data-component="popover" data-placement="${esc(side)}" `
    + `class="float bg border round shadow pad-sm">${f.content}</div>`;
};

// --- Alert (components/ui/alert.js, removed by task 142) -----------------------------------------------------------------------------------

// Alert: a box in its tone's fill; role alert for danger, status for the rest. active false renders nothing (as the component does).
const alert = (f) => {
  if (f.active === false) return '';
  const tone = f.tone ?? 'primary';
  const role = tone === 'danger' ? 'alert' : 'status';
  const variant = f.variant ? ` variant-${esc(f.variant)}` : '';
  return `<div data-component="alert" role="${role}" class="pad border round bg-${esc(tone)}${variant}">${f.content}</div>`;
};

// --- Dock and nav (nav.js (React, removed by task 131)) -------------------------------------------------------------------------

// One round item of a dock: a link (or a button) with its icon, and its name in a tooltip above it.
const dockItem = (item, i) => {
  const id = `id-${i + 1}`;
  const classes = 'dock-item btn-plain bg-muted circle col-center';
  const anchorEnd = `id="${id}-anchor" aria-describedby="${id}">${glyph(item.icon)}`;
  const anchor = item.href
    ? `<a${attr('href', item.href)} class="${classes}" aria-label="${esc(item.label)}"`
      + `${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''} ${anchorEnd}</a>`
    : `<button type="button" class="${classes}" aria-label="${esc(item.label)}" ${anchorEnd}</button>`;
  return `<li data-component="dock-item">${anchor}${tooltipBox(id, 'top', tooltipLook, esc(item.label))}</li>`;
};

// Dock: a row of round items in a pill. nav: the same widget (its label is the nav's).
const dock = (f) => {
  const label = f.label ?? 'Dock';
  const items = f.items.map(dockItem).join('');
  return `<nav data-component="dock" aria-label="${esc(label)}" class="d-grid w-max justify-self-center pad-xs bg border pill shadow">`
    + `<ul class="dock-items list-plain d-grid auto-cols items-end gap-xs">${items}</ul></nav>`;
};

// RadialMenu: a round toggle and its items on a ring (closed: each item hidden, its delay set in order).
const radialItem = (item, i) => {
  const tag = item.href ? 'a' : 'button';
  const href = attr('href', item.href);
  const type = item.href ? '' : ' type="button"';
  const delay = i * 40;
  const style = `width:3rem;aspect-ratio:1;padding:0;color:inherit;cursor:pointer;transform:none;opacity:0;pointer-events:none;`
    + `transition:transform var(--duration-slow) cubic-bezier(.34, 1.56, .64, 1) ${delay}ms, opacity var(--duration) ${delay}ms, scale var(--hover-duration)`;
  return `<${tag} data-component="radial-menu-item"${href}${type}${attr('aria-label', item.label)}${attr('title', item.label)} tabindex="-1" aria-hidden="true"`
    + ` class="circle border bg col-center" style="${style}">${icon(item.icon)}</${tag}>`;
};

const radialMenu = (f) => {
  const label = f.label ?? 'Quick menu';
  const items = f.items.map(radialItem).join('');
  return '<div id="id-1" data-component="radial-menu" class="stack" style="width:calc(5rem * 2 + 3rem);aspect-ratio:1;place-items:center">'
    + `${items}<button data-component="button" data-name="toggle" type="button" class="circle bg-gradient col-center shadow" aria-expanded="false" aria-controls="id-1"`
    + ` aria-label="${esc(label)}" style="width:calc(3rem * 1.25);aspect-ratio:1;padding:0;border:0;color:var(--light);cursor:pointer;rotate:0deg;`
    + `transition:rotate var(--duration-slow) cubic-bezier(.34, 1.56, .64, 1)">${icon('plus', { className: 'fs-lg' })}</button></div>`;
};

// TabBar: the tabs (the first one picked), a gradient bar under the row, the picked tab's panel.
const tabBar = (f) => {
  const active = 0;
  return '<div data-component="tab-bar" class="grid cols-1 gap-sm"><div class="grid cols-1 gap-0 border-bottom">'
    + `${tabStrip(f.tabs, active)}</div>`
    + f.tabs.map((tab, i) => `<div data-component="tab" role="tabpanel" class="pad-sm"${i === active ? '' : ' hidden=""'}>${tab.content}</div>`).join('')
    + '</div>';
};

// StepBar: chevrons chained into one bar: the steps before the current one done (a check), the current one the
// gradient, the rest a neutral. Each spans four columns and starts three after the last.
const stepBar = (f) => {
  const current = f.start ?? 0;
  const count = f.steps.length;
  const steps = f.steps.map((label, i) => {
    const done = i < current;
    const isCurrent = i === current;
    const classes = cx('center gap-sm icon-only-sm', i > 0 && 'shape-chevron-right', done && 'bg-primary', isCurrent && 'bg-gradient');
    const style = [
      'grid-row:1',
      `grid-column:${i * 3 + 1} / span 4`,
      'aspect-ratio:auto',
      'min-height:3rem',
      'border:0',
      `color:${i > current ? 'inherit' : 'var(--light)'}`,
      'cursor:pointer',
      'padding-inline:25%',
      i === 0 ? 'clip-path:polygon(0 0, 75% 0, 100% 50%, 75% 100%, 0 100%)' : '',
      i > current ? 'background-color:color-mix(in srgb, var(--body-color) 14%, var(--surface))' : '',
    ].filter(Boolean).join(';');
    const number = done ? icon('check') : String(i + 1);
    return `<button data-component="step-bar-step" data-name="${esc(label)}" type="button"${isCurrent ? ' aria-current="step"' : ''}`
      + ` class="${esc(classes)}" style="${style}"><strong>${number}</strong><span class="btn-text text-truncate">${esc(label)}</span></button>`;
  }).join('');
  return `<nav data-component="step-bar" aria-label="Steps" class="grid fixed gap-0" style="--cols:${count * 3 + 1};column-gap:.2rem">${steps}</nav>`;
};

// The toast (components/ui/toast.js, removed by task 164, core/toasts.js): the element that mounts the stack, and a button that adds a toast.
const toast = (f) => `<div data-component="toast" data-title="${esc(f.title)}" data-maximum="${esc(f.maximum)}" class="grid gap-sm">`
  + '<button type="button" class="btn primary" data-component="button" data-name="show-toast" data-message="Saved" data-tone="success">'
  + '<span class="btn-text">Show toast</span></button></div>';

const renderers = {
  menu,
  toast,
  modal,
  drawer,
  sidebar,
  accordion,
  tooltip,
  popover,
  alert,
  linkPreview,
  dock,
  nav: dock,
  radialMenu,
  tabBar,
  stepBar,
};

export { renderers };
