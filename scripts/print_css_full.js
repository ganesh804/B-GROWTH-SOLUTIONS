const fs = require('fs');
const bundle = fs.readFileSync('preview_bundle.js', 'utf8');

const idx = bundle.indexOf('.site-shell');
if (idx !== -1) {
  // Let's print 6000 characters from idx
  console.log(bundle.slice(idx, idx + 6000));
}
