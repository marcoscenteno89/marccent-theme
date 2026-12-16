'use client';
import { Children, cloneElement } from 'react';
import { cx } from '../../lib/cx';
import { Icon } from '../ui/icon';

/*
 * Layout widgets: honeycombs (HexGrid with HexFlip children: a team wall), and a timeline. No CSS of
 * their own: the theme's classes (grid, stack, shape, color: bg-primary-tint, glass-dark), and inline styles for what
 * only the component knows (positions, sizes). The flip is CSS (styles/hovers.css, HEX FLIP), so it works without JS.
 */

/**
 * HexGrid: its children as interlocking hexagons, on a grid. Every row track is a quarter of a hexagon; each hexagon
 * spans four, and each row starts three tracks below the last, so the rows interlock (no negative margins). Each child
 * is placed in a cell that's two columns wide; give it .shape-hexagon (or anything with the hexagon's proportions).
 * @param {number} [perRow=5] - Hexagons a row; every other row starts half a hexagon in.
 * @param {number[][]} [at] - Instead of rows: [row, column] for each child, column in half hexagons from the left
 *   (e.g. a flower: [[0,1],[0,3],[1,0],[1,2],[1,4],[2,1],[2,3]]).
 * @param {number} [gap=.94] - Each hexagon's scale in its cell: the gap between them.
 */
const HexGrid = ({ perRow = 5, at, gap = .94, className, style, children, 'data-name': name }) => {
  const items = Children.toArray(children);
  const place = (i) => at ? at[i] : [ Math.floor(i / perRow), (i % perRow) * 2 + Math.floor(i / perRow) % 2 ];
  const cols = at ? Math.max(...at.map(([ , c ]) => c)) + 2 : perRow * 2 + 1;
  return (
    <div data-component="hex-grid" data-name={name} className={cx('grid fixed gap-0', className)} style={{ '--cols': cols, gridAutoRows: '1fr', ...style }}>
      {items.map((child, i) => {
        const [ row, col ] = place(i);
        return (
          <div key={child.key ?? i} className="grid" style={{ gridRow: `${row * 3 + 1} / span 4`, gridColumn: `${col + 1} / span 2`, scale: gap }}>
            {child}
          </div>
        );
      })}
    </div>
  );
}

/**
 * HexFlip: a hexagon that turns over on hover or focus, front to back (a card flip in 3D).
 * @param {React.ReactNode} front @param {React.ReactNode} back
 * @param {string} [frontClass='bg-gradient'] @param {string} [backClass='bg-primary-darker'] - Their colors.
 * @param {string} [label] - Its name for screen readers (a person's name and role): what both faces say, read once.
 */
const HexFlip = ({ front, back, frontClass = 'bg-gradient', backClass = 'bg-primary-darker', label }) => (
  <div data-component="hex-flip" className="grid hover-flip-x" tabIndex={0} aria-label={label}>
    <div className={cx('shape-hexagon col-center text-center', frontClass)}>{front}</div>
    <div className={cx('shape-hexagon col-center text-center pad-x-sm', backClass)}>{back}</div>
  </div>
);

/**
 * Timeline: events down a gradient line, each marked by a hexagon with its icon and told in a card that points at it.
 * The line runs through every row, trimmed at the first and the last, so each item is told where it stands.
 * @param {React.ReactNode} children - Its TimelineItems (or a Loop of them), in order.
 * @example <Timeline><TimelineItem date="2024" title="Founded" icon="flag" text="Where it started." /></Timeline>
 */
const Timeline = ({ className, style, children }) => {
  const events = Children.toArray(children);
  return (
    <ol data-component="timeline" className={cx('list-plain grid cols-1 gap-0', className)} style={style}>
      {events.map((event, i) => cloneElement(event, { first: i === 0, last: i === events.length - 1 }))}
    </ol>
  );
};

/**
 * TimelineItem: one of a Timeline's events.
 * @param {string} date @param {string} title @param {React.ReactNode} [text] - A line or two under the title.
 * @param {string} [icon='circle'] - In its marker.
 */
const TimelineItem = ({ date, title, text, icon = 'circle', first = false, last = false }) => (
  <li data-component="timeline-item" className="grid gap-0" style={{ gridTemplateColumns: '2.5rem auto minmax(0, 1fr)' }}>
    {/* The line (the full height of the row, so the rows join up) with the marker over it. */}
    <div className="stack">
      <div className="bg-gradient h-100" style={{ width: '2px', justifySelf: 'center',
        ...(first && { marginTop: '1.25rem' }), ...(last && { height: '1.25rem' }) }} />
      <div className="shape-hexagon bg-gradient col-center self-start" style={{ width: '2.5rem' }}>
        <Icon name={icon} style={{ fontSize: '.8em' }} />
      </div>
    </div>
    <div className="shape-triangle-left self-start bg-primary-tint" style={{ width: '.75rem', marginTop: '.85rem', marginLeft: '.5rem' }} />
    <div className="round pad grid cols-1 gap-0 bg-primary-tint" style={{ marginBottom: 'var(--space)' }}>
      <small className="text-primary fw-bold">{date}</small>
      <strong>{title}</strong>
      {text && <p className="opacity-75">{text}</p>}
    </div>
  </li>
);

export { HexGrid, HexFlip, Timeline, TimelineItem };
