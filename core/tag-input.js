/*
 * TagInput's rules, for the plain-JS engine: typed text becomes tags.
 */
import { make } from './make';
import { Cleanup } from './cleanup';
import { removableList } from './removable-list';

/**
 * addTags: tags with the text's added. Commas split it ("red, green" is two); each is trimmed, and empty ones,
 * ones already there (case ignored) and any past maximum are left out.
 * @param {string[]} tags
 * @param {string} text
 * @param {number} [maximum] - The most tags; 0 or none for no limit.
 * @returns {string[]}
 */
const addTags = (tags, text, maximum = 0) => {
  const out = [ ...tags ];
  for (const part of text.split(',')) {
    const tag = part.trim();
    if (!tag) {
      continue;
    }
    if (maximum && out.length >= maximum) {
      break;
    }
    if (out.some((t) => t.toLowerCase() === tag.toLowerCase())) {
      continue;
    }
    out.push(tag);
  }
  return out;
};

// The keys that turn the typed text into tags.
const isCommit = (e) => e.key === 'Enter' || e.key === ',';

/**
 * tagInput: TagInput's behavior on its server-rendered markup, for the plain-JS engine: a
 * [data-component="tag-input"] (data-maximum for the most tags) holding a [data-tags] <ul>, the text <input data-tag-entry> and a hidden
 * <input> whose value is the tags joined by commas (the starting tags). Draws the same tags and keeps the hidden
 * input in step. Says so with a marccent:tags event (detail: the tags). Returns a function that stops.
 * @param {HTMLElement} root
 * @returns {() => void}
 */
const tagInput = (root) => {
  const list = root.querySelector('[data-tags]');
  const entry = root.querySelector('[data-tag-entry]');
  const hidden = root.querySelector('input[type="hidden"]');
  if (!list || !entry || !hidden) {
    return () => {};
  }
  const maximum = Number(root.dataset.maximum) || 0;
  let tags = addTags([], hidden.value, maximum);

  const use = (next) => {
    tags = next;
    hidden.value = tags.join(',');
    removableList(list, tags, {
      render: (tag) => {
        const text = make('span', '');
        text.textContent = tag;
        return text;
      },
      onRemove: (_tag, index) => {
        use(tags.filter((_, j) => j !== index));
        entry.focus();
      },
      rowClass: 'chip inline-row pill bg-primary-tint',
      buttonClass: 'btn-plain col-center circle icon-sm fs-75 hover-muted',
      rowAttributes: (tag) => ({ 'data-component': 'tag', 'data-name': tag }),
    });
    entry.disabled = Boolean(maximum) && tags.length >= maximum;
    root.dispatchEvent(new CustomEvent('marccent:tags', { detail: tags, bubbles: true }));
  };
  const commit = () => {
    use(addTags(tags, entry.value, maximum));
    entry.value = '';
  };
  const key = (e) => {
    if (isCommit(e)) {
      e.preventDefault();
      commit();
    } else if (e.key === 'Backspace' && entry.value === '' && tags.length) {
      use(tags.slice(0, -1));
    }
  };
  // A pasted list ("a, b, c") becomes tags at once.
  const paste = (e) => {
    const text = e.clipboardData.getData('text');
    if (!text.includes(',')) {
      return;
    }
    e.preventDefault();
    use(addTags(tags, entry.value + text, maximum));
    entry.value = '';
  };
  const focus = (e) => {
    if (e.target === root) {
      entry.focus();
    }
  };

  const done = new Cleanup();
  done.listen(entry, 'keydown', key);
  done.listen(entry, 'paste', paste);
  done.listen(entry, 'blur', commit);
  done.listen(root, 'click', focus);
  use(tags);
  return () => {
    done.undo();
    list.replaceChildren();
  };
};

export { tagInput, addTags, isCommit };
