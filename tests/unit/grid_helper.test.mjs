import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Grid, shuffle } from '../../lib/grid_helper.js';

const make = (row, col, index) => ({ row, col, index });

test('Grid: the constructor makes rows × cols cells, row by row, from make(row, col, index)', () => {
  const grid = new Grid(2, 3, make);
  assert.equal(grid.rows, 2);
  assert.equal(grid.cols, 3);
  assert.equal(grid.cells.length, 6);
  assert.deepEqual(grid.cells[4], { row: 1, col: 1, index: 4 });
});

test('Grid: the constructor defaults each cell to an empty object', () => {
  assert.deepEqual(new Grid(1, 2).cells, [ {}, {} ]);
});

test('Grid.size: the number of cells', () => {
  assert.equal(new Grid(2, 3).size, 6);
});

test('Grid.has: true only for positions inside the board', () => {
  const grid = new Grid(2, 3);
  assert.equal(grid.has(0, 0), true);
  assert.equal(grid.has(1, 2), true);
  assert.equal(grid.has(2, 0), false);
  assert.equal(grid.has(0, 3), false);
  assert.equal(grid.has(-1, 0), false);
});

test('Grid.get: the cell at (row, col), or undefined outside the board', () => {
  const grid = new Grid(2, 3, make);
  assert.deepEqual(grid.get(1, 2), { row: 1, col: 2, index: 5 });
  assert.equal(grid.get(5, 5), undefined);
});

test('Grid.set: replaces the cell at (row, col); outside the board it does nothing', () => {
  const grid = new Grid(2, 2);
  grid.set(0, 1, 'x');
  assert.equal(grid.cells[1], 'x');
  grid.set(9, 9, 'y');
  assert.equal(grid.cells.includes('y'), false);
});

test('Grid.position: the row and column of a cell index', () => {
  const grid = new Grid(2, 3);
  assert.deepEqual(grid.position(0), { row: 0, col: 0 });
  assert.deepEqual(grid.position(4), { row: 1, col: 1 });
  assert.deepEqual(grid.position(5), { row: 1, col: 2 });
});

test('Grid.neighbors: all 8 cells around a middle cell, sides and corners', () => {
  const grid = new Grid(3, 3, make);
  const around = grid.neighbors(1, 1).map(c => c.index).sort((a, b) => a - b);
  assert.deepEqual(around, [ 0, 1, 2, 3, 5, 6, 7, 8 ]);
});

test('Grid.neighbors: only the 4 sides with { diagonal: false }', () => {
  const grid = new Grid(3, 3, make);
  const sides = grid.neighbors(1, 1, { diagonal: false }).map(c => c.index).sort((a, b) => a - b);
  assert.deepEqual(sides, [ 1, 3, 5, 7 ]);
});

test('Grid.neighbors: a corner has only the cells that exist', () => {
  const grid = new Grid(3, 3, make);
  assert.equal(grid.neighbors(0, 0).length, 3);
  assert.equal(grid.neighbors(0, 0, { diagonal: false }).length, 2);
});

test('Grid.forEach: calls fn(cell, row, col) for every cell in order', () => {
  const grid = new Grid(2, 3);
  const calls = [];
  grid.forEach((cell, row, col) => calls.push([ row, col ]));
  assert.equal(calls.length, 6);
  assert.deepEqual(calls[0], [ 0, 0 ]);
  assert.deepEqual(calls[5], [ 1, 2 ]);
});

test('Grid.filter, find and count: pass the cells that match a test', () => {
  const grid = new Grid(2, 2, make);
  assert.deepEqual(grid.filter(c => c.row === 1).map(c => c.index), [ 2, 3 ]);
  assert.equal(grid.find(c => c.col === 1).index, 1);
  assert.equal(grid.find(() => false), undefined);
  assert.equal(grid.count(c => c.row === 0), 2);
});

test('Grid.sample: up to n different cells that pass the test', () => {
  const grid = new Grid(3, 3, make);
  const picked = grid.sample(4, c => c.row === 0 || c.row === 2);
  assert.equal(picked.length, 4);
  assert.equal(new Set(picked).size, 4);
  assert.ok(picked.every(c => c.row !== 1));
});

test('Grid.sample: fewer cells than n gives all that match; n of 0 gives none', () => {
  const grid = new Grid(2, 2, make);
  assert.equal(grid.sample(10).length, 4);
  assert.deepEqual(grid.sample(0), []);
});

test('Grid.floodFill: reaches the start and every connected cell that spreads', () => {
  const grid = new Grid(3, 3, () => ({ blank: true }));
  grid.set(2, 2, { blank: false });
  const reached = grid.floodFill(0, 0, c => c.blank, { enter: c => c.blank });
  assert.equal(reached.length, 8);
  assert.equal(reached[0], grid.get(0, 0));
  assert.ok(!reached.includes(grid.get(2, 2)));
});

test('Grid.floodFill: a start cell that does not spread gives only itself', () => {
  const grid = new Grid(2, 2);
  assert.deepEqual(grid.floodFill(0, 0, () => false), [ grid.get(0, 0) ]);
});

test('Grid.floodFill: a start outside the board gives nothing', () => {
  assert.deepEqual(new Grid(2, 2).floodFill(5, 5, () => true), []);
});

test('Grid.floodFill: { diagonal: false } spreads through sides only', () => {
  const grid = new Grid(3, 3);
  const reached = grid.floodFill(0, 0, () => true, { diagonal: false });
  assert.equal(reached.length, 9);
  const walled = new Grid(3, 3, () => ({ wall: false }));
  walled.set(0, 1, { wall: true });
  walled.set(1, 0, { wall: true });
  const pocket = walled.floodFill(0, 0, () => true, { enter: c => !c.wall, diagonal: false });
  assert.equal(pocket.length, 1, 'both sides are walled, so a diagonal step is not allowed');
});

test('Grid.cellAt: the cell under a point on a box the grid covers evenly', () => {
  const grid = new Grid(2, 3);
  assert.deepEqual(grid.cellAt(150, 50, 300, 200), { row: 0, col: 1 });
  assert.deepEqual(grid.cellAt(250, 150, 300, 200), { row: 1, col: 2 });
});

test('Grid.cellAt: points past the edge clamp to the edge cells', () => {
  const grid = new Grid(2, 3);
  assert.deepEqual(grid.cellAt(-5, -5, 300, 200), { row: 0, col: 0 });
  assert.deepEqual(grid.cellAt(999, 999, 300, 200), { row: 1, col: 2 });
});

test('shuffle: returns the same array with the same members', () => {
  const array = [ 1, 2, 3, 4 ];
  const result = shuffle(array, () => 0.5);
  assert.equal(result, array);
  assert.deepEqual([ ...result ].sort(), [ 1, 2, 3, 4 ]);
});

test('shuffle: with a fixed random function the order is fixed (Fisher-Yates)', () => {
  assert.deepEqual(shuffle([ 1, 2, 3, 4 ], () => 0), [ 2, 3, 4, 1 ]);
});

test('shuffle: an empty or one-item array is left as it is', () => {
  assert.deepEqual(shuffle([], () => 0), []);
  assert.deepEqual(shuffle([ 7 ], () => 0), [ 7 ]);
});
