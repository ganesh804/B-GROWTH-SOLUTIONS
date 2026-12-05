const fs = require('fs');
const bundle = fs.readFileSync('preview_bundle.js', 'utf8');

// Look for fontFamily definitions
const fontRegex = /fontFamily:[^}]+|font-family:[^;}"']+/gi;
console.log('FONTS IN BUNDLE:', [...new Set(bundle.match(fontRegex))].slice(0, 10));

// Look for tailwind colors or theme colors
const colorKeywords = ['bg-', 'text-', '#', 'rgb'];
console.log('Searching for themes / headings...');

// Look for strings containing B Growth or Agency
const bGrowthMentions = bundle.match(/.{0,100}(?:B-Growth|B Growth|bgrowth).{0,100}/gi) || [];
console.log('B GROWTH MENTIONS (sample):', bGrowthMentions.slice(0, 5));

// Look for styles or CSS classes
const fontClasses = bundle.match(/tracking-\[[^\]]+\]|font-\[[^\]]+\]|leading-\[[^\]]+\]/gi) || [];
console.log('CUSTOM TAILWIND UTILS (sample):', [...new Set(fontClasses)].slice(0, 20));

// Look for color hex codes that appear frequently
const hexMatches = bundle.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}/g) || [];
const hexCounts = {};
for (const h of hexMatches) {
  const norm = h.toLowerCase();
  hexCounts[norm] = (hexCounts[norm] || 0) + 1;
}
const sortedHex = Object.entries(hexCounts).sort((a,b) => b[1] - a[1]);
console.log('TOP 25 HEX COLORS IN BUNDLE:', sortedHex.slice(0, 25));
