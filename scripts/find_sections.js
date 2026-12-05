const fs = require('fs');
const page = fs.readFileSync('src/app/page.tsx', 'utf8');

// Find all section tags or comments in page.tsx
const sections = page.match(/{\/\* =+[\s\S]*?=+ \*\/}/g) || [];
console.log('SECTIONS IN PAGE.TSX:');
sections.forEach((s, i) => console.log(i + 1, s.slice(0, 100).replace(/\n/g, ' ')));
