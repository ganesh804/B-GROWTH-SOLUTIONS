const fs = require('fs');
const bundle = fs.readFileSync('preview_bundle.js', 'utf8');

// Find all matches of className in the user components
const idx = bundle.indexOf('BGROWTH / DIGITAL EXPERIENCE');
if (idx !== -1) {
  console.log('--- FOUND COMPONENT CODE ---');
  console.log(bundle.slice(Math.max(0, idx - 500), idx + 2500));
} else {
  console.log('NOT FOUND');
}
