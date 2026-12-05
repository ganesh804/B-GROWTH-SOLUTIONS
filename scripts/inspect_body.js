const fs = require('fs');
const html = fs.readFileSync('preview_site.html', 'utf8');

// Check script tags or bundle
const scripts = html.match(/<script[^>]+src=[\"']([^\"']+)[\"'][^>]*>/gi) || [];
console.log('SCRIPTS:', scripts);

// Check if there are internal style tags or inline styles
const bodyContent = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
if (bodyContent) {
  console.log('BODY LENGTH:', bodyContent[1].length);
  console.log('BODY PREVIEW (first 1500 chars):');
  console.log(bodyContent[1].slice(0, 1500));
}
