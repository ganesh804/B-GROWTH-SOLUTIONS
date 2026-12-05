const fs = require('fs');
const bundle = fs.readFileSync('preview_bundle.js', 'utf8');

const idx = bundle.indexOf('.site-shell');
console.log('INDEX OF .site-shell:', idx);
if (idx !== -1) {
  console.log(bundle.slice(Math.max(0, idx - 500), idx + 2500));
}
