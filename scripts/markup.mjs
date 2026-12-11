/*
 * npm run markup: markup/reference.json, each case of markup/cases.json with the HTML its component renders (README
 * there). npm test (--check): fails when reference.json isn't what the components render now.
 */
import { build } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REFERENCE = join(ROOT, 'markup/reference.json');

// The components in one module (React from node_modules), their stylesheets left out.
const entry = `
import { createElement, Fragment } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button } from './components/ui/button';
import { CARD_BUTTON } from './components/widgets/card-button';
import { Icon } from './components/ui/icon';
import { Section, Grid, Card } from './components/widgets/section';
import { Menu } from './components/ui/menu';
import { ToggleButton } from './components/ui/toggle-button';
import { Modal, Drawer } from './components/ui/modal';
import { Accordion, AccordionItem } from './components/ui/accordion';
import { Tooltip, Popover } from './components/ui/popover';
import { Alert } from './components/ui/alert';
import { MapView } from './components/widgets/map';
import { Blur } from './components/ui/blur';
import { Board } from './components/ui/board';
import { Grid as BoardGrid } from './lib/grid_helper';
import { Carousel } from './components/widgets/carousel';
import { SliderPager, usePager } from './components/widgets/slider-pager';
import { Clock } from './components/ui/clock';
import { Code } from './components/ui/code';
import { CodeTabs } from './components/ui/code-tabs';
import { Compare } from './components/ui/compare';
import { Counter } from './components/ui/counter';
import { DataTable } from './components/ui/data-table';
import { Divider } from './components/widgets/divider';
import { Marquee } from './components/widgets/marquee';
import { DateTime } from './components/ui/date-time';
import { Contact } from './components/ui/contact';
import { Consent } from './components/ui/consent';
import { Dock, DockItem, RadialMenu, RadialMenuItem, StepBar, StepBarStep, TabBar, Tab } from './components/widgets/nav';
import { Sidebar } from './components/widgets/sidebar';
import { ExpandButton } from './components/ui/expand-button';
import { Field } from './components/ui/field';
import { FileDrop } from './components/ui/file-drop';
import { Form, StepForm, Step } from './components/ui/form';
import { Goo } from './components/ui/goo';
import { HexFlip, HexGrid, StatCard, Timeline, TimelineItem } from './components/widgets/layout';
import { LinkPreview } from './components/ui/popover';
import { Loading } from './components/ui/loading';
import { MiniThemeEditor } from './components/theme/mini-editor';
import { ThemeEditor } from './components/theme/editor';
import { PaletteCards } from './components/theme/palette-cards';
import { PaletteSwatches } from './components/theme/palette-swatches';
import { RainbowToggle, ModeToggle, GlassToggle, ThemeReset } from './components/theme/toggles';
import { ThemeProvider } from './lib/context';
import { Orbit, OrbitItem, Countdown, Parallax } from './components/visuals/effects';
import { Pagination } from './components/ui/pagination';
import { Price } from './components/ui/price';
import { Rating, Stars } from './components/ui/rating';
import { Scenery } from './components/visuals/scenery';
import { TagInput } from './components/ui/tag-input';
import { Trace } from './components/ui/trace';
import { Typeset } from './components/ui/typeset';
import { Calendar } from './components/ui/calendar';
import { CardFan } from './components/widgets/card-fan';
import { CountUp } from './components/ui/count-up';
import { Gauge } from './components/ui/gauge';
import { Radar } from './components/ui/radar';
export { createElement, Fragment, Swiper, SwiperSlide, renderToStaticMarkup, Button, CARD_BUTTON, Icon, Section, Grid, Card, Menu, ToggleButton, Modal, Drawer, Accordion,
  AccordionItem, Tooltip, Popover, Alert, MapView,
  Blur, Board, BoardGrid, Carousel, SliderPager, usePager, Clock, Code, CodeTabs, Compare, Counter, DataTable, Divider, Dock, DockItem, RadialMenu, RadialMenuItem, StepBar, StepBarStep, TabBar, Tab, ExpandButton, Field, FileDrop, Form, StepForm, Step, Goo, HexFlip, HexGrid, StatCard, Timeline, TimelineItem, LinkPreview, Loading, Marquee, DateTime, Contact, Consent, MiniThemeEditor, ThemeEditor, PaletteCards, PaletteSwatches, RainbowToggle, ModeToggle, GlassToggle, ThemeReset, ThemeProvider, Orbit, OrbitItem, Countdown, Parallax, Pagination, Price, Rating, Stars, Scenery, TagInput, Trace, Typeset, Calendar, CardFan, CountUp, Gauge, Radar, Sidebar };
`;
const { outputFiles } = await build({
  absWorkingDir: ROOT,
  stdin: { contents: entry, resolveDir: ROOT, loader: 'js' },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  external: [ 'react', 'react/*', 'react-dom', 'react-dom/*' ],
  jsx: 'automatic',
  loader: { '.js': 'jsx', '.css': 'empty' },
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
});
mkdirSync(join(ROOT, 'node_modules/.cache'), { recursive: true });
const out = join(ROOT, 'node_modules/.cache/marccent-markup.mjs');
writeFileSync(out, outputFiles[0].text);
const {
  createElement: h, Fragment, Swiper, SwiperSlide, renderToStaticMarkup, Button, CARD_BUTTON, Icon, Section, Grid, Card, Menu, ToggleButton, Modal, Drawer, Accordion,
  AccordionItem, Tooltip, Popover, Alert, MapView,
  Blur, Board, BoardGrid, Carousel, SliderPager, usePager, Clock, Code, CodeTabs, Compare, Counter, DataTable, Divider, Dock, DockItem, RadialMenu, RadialMenuItem, StepBar, StepBarStep, TabBar, Tab, ExpandButton, Field, FileDrop, Form, StepForm, Step, Goo, HexFlip, HexGrid, StatCard, Timeline, TimelineItem, LinkPreview, Loading, Marquee, DateTime, Contact, Consent, MiniThemeEditor, ThemeEditor, PaletteCards, PaletteSwatches, RainbowToggle, ModeToggle, GlassToggle, ThemeReset, ThemeProvider, Orbit, OrbitItem, Countdown, Parallax, Pagination, Price, Rating, Stars, Scenery, TagInput, Trace, Typeset, Calendar, CardFan, CountUp, Gauge, Radar, Sidebar,
} = await import(pathToFileURL(out).href);

// A case's HTML (its content fields) goes in as a token, then in the token's place as it is.
let pieces = [];
const html = (piece) => `marccent-html-${pieces.push(piece) - 1}`;
const TOKENS = /marccent-html-(\d+)/g;
// React's ids (useId), as id-1, id-2… in the order they appear: a host picks its own.
const IDS = /«[A-Za-z0-9]+»|_R_[A-Za-z0-9]*_|:R[A-Za-z0-9]*:/g;
const ids = (markup) => {
  const seen = new Map();
  return markup.replace(IDS, (id) => seen.get(id) ?? seen.set(id, `id-${seen.size + 1}`).get(id));
};
// React 19 hoists a preload link for each eager image ahead of the markup: React's, not the component's.
const PRELOADS = /<link rel="preload" as="image"[^>]*>/g;

// The canvas's ratio tokens (settings.json: Canvas.ratio), as the --canvas-ratio value.
const CANVAS_RATIO = { square: '1 / 1', wide: '16 / 9', tall: '4 / 5' };

// Each component's fields (cases.json) as its props.
const RENDER = {
  button: (f) => h(Button, {
    href: f.href,
    icon: f.icon || false,
    trace: f.trace,
    align: f.align || undefined,
    className: f.classes || undefined,
    ...(f.newTab && { target: '_blank', rel: 'noopener noreferrer' }),
  }, f.label),
  // The two looks of a StatCard's button (components/widgets/card-button.js), as inline styles on the Button.
  cardButton: (f) => h(Button, {
    href: f.href,
    icon: f.icon || false,
    style: CARD_BUTTON[f.look],
  }, f.label),
  icon: (f) => h(Icon, { name: f.name, family: f.family, className: f.classes || undefined }),
  section: (f) => h(Section, {
    as: f.tag, width: f.width, verticalPadding: f.verticalPadding, gap: f.gap, surface: f.surface, mode: f.mode, center: f.center,
    minimumHeight: f.minimumHeight, image: f.image, imageAlt: f.imageAlt, shade: f.shade, className: f.classes || undefined,
  }, html(f.content)),
  grid: (f) => h(Grid, {
    layout: f.layout, columns: f.columns, minimumColumnWidth: f.minimumColumnWidth, gap: f.gap, alignItems: f.alignItems, center: f.center, dense: f.dense, minimumRowHeight: f.minimumRowHeight || undefined,
    className: f.classes || undefined,
  }, html(f.content)),
  card: (f) => h(Card, {
    surface: f.surface, round: f.round, padding: f.padding, gap: f.gap, hover: f.hover, center: f.center, variant: f.variant || undefined,
    className: f.classes || undefined,
  }, html(f.content)),
  menu: (f) => h(Menu, { items: f.items, label: f.label, layout: f.layout || undefined, iconOnly: f.iconOnly, fold: f.fold }),
  toggleButton: (f) => h(ToggleButton, {
    icon: f.icon, activeIcon: f.activeIcon || undefined, controls: f.controls, defaultOpen: f.open, className: f.classes || undefined,
  }, f.label),
  modal: (f) => h(Modal, { title: f.title, show: false, setShow: () => {}, variant: f.variant || undefined }, html(f.content)),
  drawer: (f) => h(Drawer, { title: f.title, show: false, setShow: () => {}, side: f.side }, html(f.content)),
  // Its brand (a link, when the case has one) and a column of links; the wide layout is what the server renders.
  sidebar: (f) => h(Sidebar, { label: f.label, brand: f.brand ? h('a', { href: f.brand.href }, f.brand.name) : undefined },
    h(Menu, { items: f.items, label: f.label, layout: 'cols-1', className: 'menu-vertical' })),
  accordion: (f) => h(Accordion, { defaultOpen: f.open, multiple: f.multiple },
    f.items.map((item, i) => h(AccordionItem, { key: i, header: item.header }, html(item.content)))),
  // The trigger is a button with this label.
  tooltip: (f) => h(Tooltip, { content: f.content, side: f.side }, h('button', { type: 'button', className: 'btn-link' }, f.trigger)),
  popover: (f) => h(Popover, { label: f.label, side: f.side, content: html(f.content) }, h('button', { type: 'button', className: 'btn' }, f.trigger)),
  alert: (f) => h(Alert, { tone: f.tone }, html(f.content)),
  map: (f) => h(MapView, { apiKey: f.key || undefined, center: { lat: f.latitude, long: f.longitude }, zoom: f.zoom,
    marker: f.marker ? { title: f.title, link: f.link || undefined } : undefined, title: f.title, embed: f.embed || undefined,
    markers: f.markers, cluster: f.cluster }),
  // The canvas animation element: no React component, the attributes are the contract (visuals/canvas-scanner.js).
  animation: (f) => h('div', { 'data-component': 'animation', 'data-name': f.name, 'data-frame-rate': f.frameRate, 'data-colors': f.colors || undefined,
    className: f.classes || undefined }),
  // The graph (components/visuals/graph.js, React's Graph): the frame with the graph class, the chart's wrapper (its
  // readout; the canvas is drawn by the setup), a column of prices and a row of dates (both aria-hidden). The data is
  // also one JSON script child for the plain-JS setup (no inline JS). Dates: ISO strings, DD and MM cut from them.
  graph: (f) => {
    const { data, base = 100 } = f;
    const step = (data.max - data.min) / base;
    const labels = Math.floor(base / 10);
    const prices = Array.from({ length: labels }, (_, i) => data.min + (labels - 1 - i) * step * 10);
    return h('div', { 'data-component': 'graph', className: ['graph', f.classes].filter(Boolean).join(' ') },
      h('div', { className: 'grid cols-1 gap-0' }, h('div', { className: 'graph-readout order-first' })),
      h('div', { className: 'graph-prices', 'aria-hidden': 'true' }, prices.map((p, i) => h('div', { key: i }, String(Math.trunc(p))))),
      h('div', { className: 'graph-dates', 'aria-hidden': 'true' }, data.data.map((day, i) => h('div', { key: i },
        h('div', null, day.Date.slice(8, 10)), h('div', null, day.Date.slice(5, 7))))),
      h('script', { type: 'application/json', dangerouslySetInnerHTML: { __html: JSON.stringify({ base, data }) } }));
  },
  // The animation player (components/visuals/animations.js): the picked animation large, then every one as a card with
  // its Play button (aria-pressed on the picked one). No Swiper in the markup: the cards are a plain row.
  animations: (f) => {
    const cur = f.items[f.active];
    return h('div', { 'data-component': 'anim-player', 'data-active': f.active, className: 'grid cols-1 gap-sm' },
      h('article', { className: 'bg border round shadow overflow-hidden stack', style: { aspectRatio: '16 / 9' } },
        h('div', { 'data-component': 'animation', 'data-name': cur.key, role: 'img', 'aria-label': `${cur.name} animation`, className: 'w-100 h-100' }),
        h('div', { className: 'overlay overlay-sm' }),
        h('div', { className: 'grid cols-1 gap-sm pad self-end', style: { color: 'var(--light)' } },
          h('small', { className: 'text-uppercase fw-bold tracking-wide opacity-75' }, `Now playing · ${f.active + 1} / ${f.items.length}`),
          h('h3', { className: 'display-sm', style: { margin: 0 } }, cur.name),
          h('p', { style: { margin: 0 } }, cur.about))),
      h('div', { className: 'grid cols-1 gap-sm' }, f.items.map((anim, i) => {
        const picked = i === f.active;
        return h('div', { key: anim.key, className: `bg border round grid cols-1 gap-0 overflow-hidden hover-holographic ${picked ? 'shadow-lg' : 'shadow'}`,
          style: picked ? { borderColor: 'var(--primary)' } : undefined },
          h('div', { 'data-component': 'animation', 'data-name': anim.key, 'data-frame-rate': '20', className: 'border-bottom', style: { height: '160px' } }),
          h('div', { className: 'header pad' },
            h('div', { className: 'grid cols-1 gap-0' },
              h('span', { className: 'fw-bold' }, anim.name),
              h('span', { className: 'fs-sm opacity-75 text-truncate' }, anim.about)),
            h('button', { 'data-component': 'button', 'data-name': 'play', type: 'button', 'aria-pressed': String(picked),
              className: picked ? 'gradient' : 'outline-primary' }, 'Play')));
      })));
  },
  // The filter, then the shapes it melts: the content goes in the element that uses the filter (filter: url(#id)).
  blur: (f) => h('div', null, h(Blur, { id: f.id }), h('div', { style: { filter: `url(#${f.id})` } }, html(f.content))),
  board: (f) => h(Board, { grid: new BoardGrid(f.rows, f.cols, () => ({})), gap: f.gap },
    (cell, i) => h('button', { key: i, type: 'button', className: 'btn-plain square bg border', 'aria-label': `Cell ${i + 1}` })),
  carousel: (f) => h(Carousel, { slideWidth: f.slideWidth, label: f.label }, f.slides.map((t, i) => h('div', { key: i, className: 'bg border round pad' }, t))),
  // The pager on its own: usePager is a hook, so it runs inside a component (on a page, the Carousel's). No Swiper here.
  // A .swiper with its slides directly before the pager, as the cases page needs (core/slider-pager.js pages the .swiper before it).
  sliderPager: (f) => h(({ compact, slides }) => {
    const pager = usePager();
    return h(Fragment, null,
      h(Swiper, { ...pager.swiperProps, slidesPerView: 'auto', spaceBetween: 24, className: 'w-100', style: { paddingBlock: 'var(--space) 2.25rem' } },
        // Wider than the cases row, so the track has at least two pages (#389).
        slides.map((t, i) => h(SwiperSlide, { key: i, style: { width: '30rem', height: 'auto' } }, h('div', { className: 'bg border round pad' }, t)))),
      h(SliderPager, { pager, compact }));
  }, { compact: f.compact || undefined, slides: f.slides }),
  clock: (f) => h(Clock, { face: f.face, format: f.format }),
  countUp: (f) => h(CountUp, { to: f.to, decimals: f.decimals, prefix: f.prefix, suffix: f.suffix }),
  gauge: (f) => h(Gauge, { value: f.value, maximum: f.maximum, face: f.face, unit: f.unit, label: f.label }),
  radar: (f) => h(Radar, { axes: f.axes, label: f.label }),
  // Its cards: the theme's Card with a title in it.
  cardFan: (f) => h(CardFan, { spread: f.spread, label: f.label }, f.cards.map((title) => h(Card, { key: title, center: true }, h('strong', null, title)))),
  calendar: (f) => h(Calendar, { mode: f.mode, weekStart: f.weekStart }),
  code: (f) => h(Code, { language: f.language, label: f.label }, f.code),
  codeTabs: (f) => h(CodeTabs, { value: f.value, onChange: () => {}, languages: f.languages }),
  compare: (f) => h(Compare, { before: h('img', { src: f.before, alt: f.beforeAlt }), after: h('img', { src: f.after, alt: f.afterAlt }),
    beforeLabel: f.beforeLabel, afterLabel: f.afterLabel, start: f.start, label: f.label }),
  countdown: (f) => h(Countdown, { from: f.from }),
  counter: (f) => h(Counter, { active: false, controls: f.controls }),
  dataTable: (f) => h(DataTable, { columns: f.columns, rows: f.rows, label: f.label, pageSize: f.pageSize, search: f.search }),
  marquee: (f) => h(Marquee, { duration: f.duration, reverse: f.reverse, label: f.label || undefined, className: f.classes || undefined }, html(f.content)),
  divider: (f) => h(Divider, { shape: f.shape, edge: f.edge, size: f.size, motion: f.motion || undefined, scroll: f.scroll || undefined, flip: f.flip }),
  // The canvas (settings.json: Canvas, CanvasItem): no React component, the markup is the contract. Each layer is placed by
  // its x and y (percent, default 50: its centre); the ratio is the canvas's --canvas-ratio (default wide, 16 / 9).
  canvas: (f) => h('div', { className: 'canvas', 'data-component': 'canvas', style: { '--canvas-ratio': CANVAS_RATIO[f.ratio ?? 'wide'] },
    role: f.label ? 'group' : undefined, 'aria-label': f.label || undefined },
    f.layers.map((layer, i) => h('div', { key: i, className: 'canvas-item', style: { '--x': layer.x ?? 50, '--y': layer.y ?? 50 } }, html(layer.content)))),
  dock: (f) => h(Dock, { label: f.label }, f.items.map((item) => h(DockItem, { key: item.label, ...item }))),
  // The nav widget (components/widgets/nav.js) as a site's nav: a Dock, the one of its widgets that is a row of links.
  nav: (f) => h(Dock, { label: f.label }, f.items.map((item) => h(DockItem, { key: item.label, ...item }))),
  expandButton: (f) => h(ExpandButton, { icon: f.icon, label: f.label }, html(f.content)),
  field: (f) => h(Field, { name: f.name, label: f.label, type: f.type, required: f.required, as: f.as || undefined }),
  fileDrop: (f) => h(FileDrop, { name: f.name, label: f.label, hint: f.hint, accept: f.accept, multiple: f.multiple }),
  form: (f) => h(Form, { onSubmit: () => {}, submitLabel: f.submitLabel }, f.fields.map((x) => h(Field, { key: x.name, ...x }))),
  goo: () => h(Goo),
  hexFlip: (f) => h(HexFlip, { front: f.front, back: f.back, label: f.label }),
  hexGrid: (f) => h(HexGrid, { perRow: f.perRow }, f.cells.map((t, i) => h('div', { key: i, className: 'shape-hexagon bg-gradient col-center' }, t))),
  // A team wall: each person a HexFlip in the honeycomb grid, in rows (perRow) or at set positions (at).
  layout: (f) => h(HexGrid, { perRow: f.perRow, at: f.at }, f.people.map((person) => h(HexFlip, { key: person.label, front: person.front, back: person.back, label: person.label }))),
  linkPreview: (f) => h(LinkPreview, { title: f.title, text: f.text, side: f.side }, h('a', { href: f.href }, f.link)),
  loading: (f) => h(Loading, { require: [ null ], kind: f.kind }),
  // The editors under the provider, as on a page: their markup before the theme has loaded (theme: null on the server).
  miniThemeEditor: (f) => h(ThemeProvider, { path: '/' }, h(MiniThemeEditor, { scope: f.scope })),
  themeEditor: (f) => h(ThemeProvider, { path: '/' }, h(ThemeEditor, { scope: f.scope })),
  paletteCards: (f) => h(ThemeProvider, { path: '/' }, h(PaletteCards, { scope: f.scope })),
  paletteSwatches: (f) => h(ThemeProvider, { path: '/' }, h(PaletteSwatches, { scope: f.scope, slider: f.slider })),
  // The four toggles in a row, as a host would put them: a wrapper with the theme's row classes.
  toggles: (f) => h(ThemeProvider, { path: '/' }, h('div', { className: 'row-wrap gap-sm' },
    h(ModeToggle, { scope: f.scope }), h(GlassToggle, { scope: f.scope }), h(RainbowToggle, { scope: f.scope }), h(ThemeReset, { scope: f.scope }))),
  orbit: (f) => h(Orbit, { period: f.period, direction: f.direction, sync: f.sync, autoPlay: f.autoPlay, interval: f.interval, tilt: f.tilt,
    positions: f.positions, startAngle: f.startAngle }, (f.items ?? []).map((item) => h(OrbitItem, { key: item.title, ...item }))),
  // The solar system: one Orbit of the planets; the picked planet's name and fact show in its hub.
  solarSystem: (f) => h(Orbit, {}, f.planets.map((planet) => h(OrbitItem, { key: planet.title, ...planet }))),
  pagination: (f) => h(Pagination, { total: f.total, pageSize: f.pageSize, current: f.current, update: () => {}, label: f.label }),
  parallax: (f) => h(Parallax, { speed: f.speed }, html(f.content)),
  'date-time': (f) => h(DateTime, { value: f.value, end: f.end || undefined, show: f.show, locale: f.locale, timeZone: f.timeZone, now: f.now }),
  consent: (f) => h(Consent, { text: f.text, accept: f.accept, reject: f.reject, policy: f.policy || undefined }),
  contact: (f) => h(Contact, { kind: f.kind, value: f.value, label: f.label || undefined, icon: f.icon }),
  price: (f) => h(Price, { amount: f.amount, currency: f.currency, per: f.per || undefined, was: f.was || undefined }),
  radialMenu: (f) => h(RadialMenu, { label: f.label }, f.items.map((item) => h(RadialMenuItem, { key: item.label, ...item }))),
  rating: (f) => h(Rating, { name: f.name, label: f.label, maximum: f.maximum, icon: f.icon }),
  stars: (f) => h(Stars, { value: f.value, maximum: f.maximum, icon: f.icon }),
  scenery: (f) => h(Scenery, { layers: f.layers, height: f.height }),
  statCard: (f) => h(StatCard, { icon: f.icon, value: f.value, label: f.label, fill: f.fill, text: f.text }),
  stepBar: (f) => h(StepBar, { start: f.start }, f.steps.map((label) => h(StepBarStep, { key: label, label }))),
  stepForm: (f) => h(StepForm, { onSubmit: () => {} }, f.steps.map((st) => h(Step, { key: st.name, name: st.name }, st.fields.map((x) => h(Field, { key: x.name, ...x }))))),
  tabBar: (f) => h(TabBar, {}, f.tabs.map((t) => h(Tab, { key: t.label, label: t.label, icon: t.icon }, html(t.content)))),
  tagInput: (f) => h(TagInput, { name: f.name, label: f.label, suggestions: f.suggestions, maximum: f.maximum }),
  timeline: (f) => h(Timeline, {}, f.events.map((event) => h(TimelineItem, { key: event.title, ...event }))),
  trace: () => h(Trace),
  typeset: (f) => h(Typeset, { as: f.as }, f.text),
};

// The components pass popoverTarget (React's name for the prop; React would warn on popovertarget). Server rendering writes
// that name as it is, so it's put back as the HTML attribute, popovertarget, which is what a page carries.
const POPOVER_TARGET = / popoverTarget=/g;

const render = (name, fields) => {
  pieces = [];
  const markup = renderToStaticMarkup(RENDER[name](fields)).replace(PRELOADS, '').replace(POPOVER_TARGET, ' popovertarget=');
  return ids(markup).replace(TOKENS, (_, i) => pieces[i]);
};

const cases = JSON.parse(readFileSync(join(ROOT, 'markup/cases.json'), 'utf8'));
const reference = Object.fromEntries(Object.entries(cases).map(([ name, list ]) => [
  name,
  list.map((c) => ({ ...c, html: render(name, c.fields) })),
]));
const json = `${JSON.stringify(reference, null, 2)}\n`;

if (process.argv.includes('--check')) {
  if (readFileSync(REFERENCE, 'utf8') !== json) {
    console.error('markup/reference.json is out of date with the components: run npm run markup and commit it.');
    process.exit(1);
  }
  console.log('markup/reference.json matches the components.');
} else {
  writeFileSync(REFERENCE, json);
  console.log('Wrote markup/reference.json.');
}
