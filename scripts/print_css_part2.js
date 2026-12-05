const fs = require('fs');
const bundle = fs.readFileSync('preview_bundle.js', 'utf8');

const idx = bundle.indexOf('.site-shell');
if (idx !== -1) {
  console.log(bundle.slice(idx + 5000, idx + 11000));
}
