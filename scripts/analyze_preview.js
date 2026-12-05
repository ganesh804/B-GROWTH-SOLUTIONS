const fs = require('fs');
const html = fs.readFileSync('preview_site.html', 'utf8');

// Look for fonts
const fontMatches = html.match(/fonts\.googleapis\.com[^\s"']+/gi) || [];
console.log('--- GOOGLE FONTS ---');
console.log([...new Set(fontMatches)]);

// Look for font-family
const fontFamilyMatches = html.match(/font-family:[^;}"']+/gi) || [];
console.log('--- FONT FAMILIES ---');
console.log([...new Set(fontFamilyMatches)].slice(0, 20));

// Look for CSS variables
const varMatches = html.match(/--[a-zA-Z0-9_-]+:\s*[^;]+/g) || [];
console.log('--- CSS VARIABLES ---');
console.log([...new Set(varMatches)].slice(0, 40));

// Look for stylesheet links
const linkMatches = html.match(/<link[^>]+>/gi) || [];
console.log('--- LINKS ---');
console.log(linkMatches.filter(l => l.includes('stylesheet') || l.includes('font')));

// Check title and meta
const title = html.match(/<title>[\s\S]*?<\/title>/i);
console.log('TITLE:', title ? title[0] : 'None');
