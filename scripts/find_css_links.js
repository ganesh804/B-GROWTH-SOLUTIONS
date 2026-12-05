const fs = require('fs');
const html = fs.readFileSync('preview_site.html', 'utf8');

const cssLinks = html.match(/href=[\"'][^\"']+\.css[\"']/gi) || [];
console.log('CSS LINKS IN HTML:', cssLinks);
