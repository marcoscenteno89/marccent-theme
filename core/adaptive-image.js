// JS for: reading the background behind an image at runtime, which CSS cannot do (rule 13.2).
/*
 * Adaptive image, part 1: pure functions that read the background behind an image and say whether it is dark or light,
 * so the white version of a logo or picture can be shown on a dark background. No DOM registration here (the component
 * is wired up in a later step). findBackground reads computed styles; the other two work on plain values.
 */

const WHITE = [255, 255, 255];

// Linear sRGB channel (0-255) from its gamma-encoded value, as WCAG defines it.
const linearChannel = (channel) => {
  const s = channel / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

/**
 * A computed CSS color as { rgb: [r, g, b] (0-255), alpha: 0-1 }. Reads rgb(...), rgba(...) and color(srgb ...) (what
 * color-mix() computes). Returns null for anything else.
 * @param {string} css
 * @returns {{ rgb: number[], alpha: number } | null}
 */
export const parseColor = (css) => {
  const match = /^(rgba?|color)\((.*)\)$/s.exec(String(css ?? '').trim());
  if (!match) return null;
  const parts = match[2].split(/[\s,/]+/).filter(Boolean);
  const isColorFunction = match[1] === 'color';
  if (isColorFunction) {
    if (parts[0] !== 'srgb') return null;
    parts.shift();
  }
  if (parts.length < 3) return null;
  const channels = [];
  for (const token of parts.slice(0, 3)) {
    const value = Number.parseFloat(token);
    if (Number.isNaN(value)) return null;
    // Percentages are 0-100 of the full range; color(srgb) numbers are 0-1; rgb() numbers are 0-255.
    if (token.endsWith('%')) channels.push(value * 2.55);
    else channels.push(isColorFunction ? value * 255 : value);
  }
  let alpha = 1;
  if (parts[3] !== undefined) {
    const value = Number.parseFloat(parts[3]);
    if (Number.isNaN(value)) return null;
    alpha = parts[3].endsWith('%') ? value / 100 : value;
  }
  return { rgb: channels, alpha };
};

// True for an empty value, the keyword 'transparent', or any color whose alpha is 0.
const isTransparent = (css) => {
  if (!css) return true;
  if (String(css).trim() === 'transparent') return true;
  return parseColor(css)?.alpha === 0;
};

/**
 * The background behind an element: walks up from its parent and returns the computed background of the first ancestor
 * whose backgroundColor is not transparent. When none is, it uses the page's root (<html>) color, or white when that is
 * transparent too.
 * @param {Element} element
 * @returns {{ backgroundColor: string, backgroundImage: string }}
 */
export const findBackground = (element) => {
  for (let ancestor = element.parentElement; ancestor; ancestor = ancestor.parentElement) {
    const { backgroundColor, backgroundImage } = getComputedStyle(ancestor);
    if (!isTransparent(backgroundColor)) return { backgroundColor, backgroundImage };
  }
  const root = getComputedStyle(document.documentElement);
  if (isTransparent(root.backgroundColor)) return { backgroundColor: 'rgb(255, 255, 255)', backgroundImage: 'none' };
  return { backgroundColor: root.backgroundColor, backgroundImage: root.backgroundImage };
};

/**
 * What a background reads as, for toneOf(). A linear-gradient(...) gives the average RGB of its color stops. A url(...)
 * (a photo) gives 'photo': the caller then reads the background color instead. Anything else gives the color's RGB
 * (white if it can't be read).
 * @param {string} backgroundColor computed background-color
 * @param {string} [backgroundImage='none'] computed background-image
 * @returns {number[] | 'photo'}
 */
export const backgroundToTone = (backgroundColor, backgroundImage = 'none') => {
  const image = String(backgroundImage ?? 'none');
  if (/linear-gradient\(/i.test(image)) {
    const stops = image.match(/(?:rgba?|color)\([^)]*\)/g)?.map(parseColor).filter(Boolean) ?? [];
    if (stops.length) {
      return [0, 1, 2].map(i => stops.reduce((sum, stop) => sum + stop.rgb[i], 0) / stops.length);
    }
  } else if (/url\(/i.test(image)) {
    return 'photo';
  }
  return parseColor(backgroundColor)?.rgb ?? WHITE;
};

/**
 * WCAG relative luminance of an RGB color; 'dark' when it is below 0.5 (so the white version of an image shows),
 * otherwise 'light'.
 * @param {number[]} rgb [r, g, b], each 0-255
 * @returns {'dark' | 'light'}
 */
export const toneOf = ([r, g, b]) => {
  const luminance = 0.2126 * linearChannel(r) + 0.7152 * linearChannel(g) + 0.0722 * linearChannel(b);
  return luminance < 0.5 ? 'dark' : 'light';
};
