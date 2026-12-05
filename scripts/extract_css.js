const fs = require('fs');
const bundle = fs.readFileSync('preview_bundle.js', 'utf8');

// Search for browser-screen or screen-title in CSS strings in bundle
const cssMatches = [];
let re = /([^{}]*\{\s*[^{}]*(?:browser-screen|screen-nav|screen-title|font-family|\.hero|\.nav)[^{}]*\})/gi;
let m;
// Also look for webpack css injection
const cssInjections = bundle.match(/push\(\[[^\]]*,\s*"([^"]+)"/g) || [];
console.log('CSS INJECTIONS COUNT:', cssInjections.length);

// Let's dump all CSS in bundle
const cssRegex = /___CSS_LOADER_EXPORT___\.push\(\[[^\]]*,\s*"([\s\S]*?)"\s*,\s*""\s*\]\);/g;
let match;
let allCss = '';
while ((match = cssRegex.exec(bundle)) !== null) {
  allCss += match[1].replace(/\\n/g, '\n').replace(/\\"/g, '"') + '\n';
}

console.log('EXTRACTED CSS LENGTH:', allCss.length);
fs.writeFileSync('extracted_preview.css', allCss);
console.log('WROTE TO extracted_preview.css');
