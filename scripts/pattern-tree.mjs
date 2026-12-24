/*
 * Reads one pattern's HTML and returns a neutral tree of nodes: no WordPress or Django output, only the shape the
 * converters will read. Part of #32.
 *
 *   import { parsePatternHtml } from './scripts/pattern-tree.mjs';
 *   const nodes = parsePatternHtml('<a href="/contact" data-component="button">…</a>');
 *
 * Returns an array of top-level nodes. Each node is:
 *   { component, tag, attributes, classes, text, children }
 * - component: the value of the element's data-component attribute, or null for a plain tag wrapper.
 * - tag: the lowercase tag name.
 * - attributes: every attribute except class and data-component (a tag wrapper has none).
 * - classes: the class attribute split on whitespace.
 * - text: the element's own text (its direct text children, whitespace collapsed and trimmed). Text that sits between
 *   child elements is not joined in; read it from the children's text.
 * - children: the child nodes, in order.
 *
 * Rejected, each with an Error whose message names the line (and which error it is): any <script> or <style>
 * element, any style attribute, any id attribute, and any data-component value that is not a key of
 * markup/reference.json.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseFragment } from 'parse5';

const REFERENCE_PATH = fileURLToPath(new URL('../markup/reference.json', import.meta.url));
const COMPONENTS = new Set(Object.keys(JSON.parse(readFileSync(REFERENCE_PATH, 'utf8'))));

const REJECTED_ELEMENTS = new Set(['script', 'style']);

function lineOf(node) {
  return node.sourceCodeLocation?.startLine ?? 'unknown';
}

function reject(line, message) {
  throw new Error(`pattern-tree: line ${line}: ${message}`);
}

function ownText(element) {
  return element.childNodes
    .filter((child) => child.nodeName === '#text')
    .map((child) => child.value)
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

function checkElement(element) {
  const tag = element.tagName;
  const line = lineOf(element);

  if (REJECTED_ELEMENTS.has(tag)) {
    reject(line, `<${tag}> is not allowed in a pattern`);
  }

  for (const attribute of element.attrs) {
    if (attribute.name === 'style') {
      reject(line, `a style attribute is not allowed (on <${tag}>)`);
    }
    if (attribute.name === 'id') {
      reject(line, `an id attribute is not allowed (on <${tag}>)`);
    }
  }

  const component = element.attrs.find((attribute) => attribute.name === 'data-component')?.value;
  if (component !== undefined && !COMPONENTS.has(component)) {
    reject(line, `unknown component "${component}" (not a key in markup/reference.json)`);
  }
}

function toNode(element) {
  checkElement(element);

  const hasComponent = element.attrs.some((attribute) => attribute.name === 'data-component');
  const component = hasComponent
    ? element.attrs.find((attribute) => attribute.name === 'data-component').value
    : null;
  const classAttribute = element.attrs.find((attribute) => attribute.name === 'class')?.value ?? '';

  const attributes = {};
  if (hasComponent) {
    for (const attribute of element.attrs) {
      if (attribute.name !== 'class' && attribute.name !== 'data-component') {
        attributes[attribute.name] = attribute.value;
      }
    }
  }

  // <template> keeps its children in .content, so walk those too.
  const childSource = element.tagName === 'template' && element.content ? element.content : element;

  return {
    component,
    tag: element.tagName,
    attributes,
    classes: classAttribute.split(/\s+/).filter(Boolean),
    text: ownText(element),
    children: childSource.childNodes.filter((child) => child.tagName).map(toNode),
  };
}

export function parsePatternHtml(html) {
  const fragment = parseFragment(String(html), { sourceCodeLocationInfo: true });
  return fragment.childNodes.filter((child) => child.tagName).map(toNode);
}
