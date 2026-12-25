#!/usr/bin/env node
// Checks every text colour on every background against WCAG AA.
// Usage: node contrast.mjs --text "#222222,#c8231b" --on "#ffffff,#ffc527"
const read = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i < 0 ? [] : (process.argv[i + 1] ?? '').split(',').map((c) => c.trim()).filter(Boolean);
};
const texts = read('text');
const grounds = read('on');
const hex = (color) => {
  const short = color.match(/^#?([\da-f])([\da-f])([\da-f])$/i);
  const long = color.match(/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);
  const parts = short ? short.slice(1).map((c) => c + c) : long?.slice(1);
  if (!parts) { console.error(`Not a hex colour: ${color}`); process.exit(2); }
  return parts.map((part) => parseInt(part, 16) / 255);
};
if (!texts.length || !grounds.length) {
  console.error('Usage: node contrast.mjs --text "#222222,#c8231b" --on "#ffffff,#ffc527"');
  process.exit(2);
}
const light = (color) => {
  const [r, g, b] = hex(color).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
for (const ground of grounds) {
  for (const text of texts) {
    const [a, b] = [light(text), light(ground)].sort((x, y) => y - x);
    const ratio = (a + 0.05) / (b + 0.05);
    const shown = Math.floor(ratio * 100) / 100; // never round up to a pass
    const verdict = ratio >= 4.5 ? 'any text' : ratio >= 3 ? 'large text, icons and outlines only' : 'decoration only';
    console.log(`${text} on ${ground}  ${shown.toFixed(2)}:1  ${verdict}`);
  }
}
