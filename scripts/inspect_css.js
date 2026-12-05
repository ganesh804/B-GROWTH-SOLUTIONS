const fs = require('fs');
const bundle = fs.readFileSync('preview_bundle.js', 'utf8');

// Find all occurrences of CSS rules
const idx = bundle.indexOf('screen-title');
if (idx !== -1) {
  console.log('INDEX OF screen-title:', idx);
  // find css string surrounding screen-title
  const sub = bundle.slice(Math.max(0, idx - 1500), idx + 1500);
  console.log(sub);
} else {
  console.log('NOT FOUND');
}
