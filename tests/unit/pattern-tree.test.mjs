/*
 * Unit test for scripts/pattern-tree.mjs: the neutral tree of one pattern's HTML, and the rejections that name a line.
 *
 *   node --test tests/unit/pattern-tree.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parsePatternHtml } from '../../scripts/pattern-tree.mjs';

const reference = JSON.parse(readFileSync(new URL('../../markup/reference.json', import.meta.url), 'utf8'));
const buttonCase = reference.button.find((item) => item.case === 'a link with an icon');

test('fixture: the button case from markup/reference.json exists', () => {
  assert.ok(buttonCase, 'reference.json has no "a link with an icon" case under button');
});

test('tree: a button becomes a node with its component, tag, attributes and classes', () => {
  const [button] = parsePatternHtml(buttonCase.html);

  assert.equal(button.component, 'button');
  assert.equal(button.tag, 'a');
  assert.deepEqual(button.classes, ['btn', 'primary']);
  assert.equal(button.attributes.href, '/contact');
  assert.equal(button.attributes['aria-label'], 'Message me');
  assert.equal(button.attributes.class, undefined, 'class is kept in classes, not attributes');
  assert.equal(button.attributes['data-component'], undefined, 'data-component is kept in component, not attributes');
});

test('tree: the icon inside the button is a child node with its component', () => {
  const [button] = parsePatternHtml(buttonCase.html);
  const [icon, label] = button.children;

  assert.equal(icon.component, 'icon');
  assert.equal(icon.tag, 'i');
  assert.deepEqual(icon.classes, ['fa-solid', 'fa-message', 'btn-icon']);
  assert.equal(icon.attributes['aria-hidden'], 'true');
});

test('tree: a plain tag wrapper has no component and keeps only its tag, classes, text and children', () => {
  const [button] = parsePatternHtml(buttonCase.html);
  const label = button.children[1];

  assert.equal(label.component, null);
  assert.equal(label.tag, 'span');
  assert.deepEqual(label.classes, ['btn-text']);
  assert.deepEqual(label.attributes, {});
  assert.equal(label.text, 'Message me');
  assert.deepEqual(label.children, []);
});

test('tree: a plain wrapper with no class attribute has an empty class list', () => {
  const [node] = parsePatternHtml('<div data-component="section"><p>Hi</p></div>');
  assert.deepEqual(node.children[0].classes, []);
});

test('reject: a <script> element names its line', () => {
  const html = '<div data-component="section">\n<p>Hi</p>\n<script>alert(1)</script>\n</div>';
  assert.throws(() => parsePatternHtml(html), (error) => {
    assert.match(error.message, /line 3: <script> is not allowed/);
    return true;
  });
});

test('reject: a nested <script> inside a component is caught too', () => {
  const html = '<a href="/x" data-component="button"><span><script>x()</script></span></a>';
  assert.throws(() => parsePatternHtml(html), /line 1: <script> is not allowed/);
});

test('reject: a style attribute names its line and element', () => {
  const html = '<div data-component="section">\n<p style="color: red">Hi</p>\n</div>';
  assert.throws(() => parsePatternHtml(html), /line 2: a style attribute is not allowed \(on <p>\)/);
});

test('reject: a <style> element names its line', () => {
  const html = '<p>Hi</p>\n<style>p { color: red }</style>';
  assert.throws(() => parsePatternHtml(html), /line 2: <style> is not allowed/);
});

test('reject: an id attribute names its line', () => {
  const html = '<div data-component="section">\n<h2 id="top">Hi</h2>\n</div>';
  assert.throws(() => parsePatternHtml(html), /line 2: an id attribute is not allowed \(on <h2>\)/);
});

test('reject: a component name not in markup/reference.json names its line', () => {
  const html = '<div data-component="section">\n<div data-component="notAComponent">Hi</div>\n</div>';
  assert.throws(() => parsePatternHtml(html), /line 2: unknown component "notAComponent" \(not a key in markup\/reference.json\)/);
});

test('reject: an unknown component on its own (the single-line case)', () => {
  assert.throws(
    () => parsePatternHtml('<div data-component="carouselX">Hi</div>'),
    /line 1: unknown component "carouselX"/,
  );
});
