const fs = require('fs');
const bundle = fs.readFileSync('preview_bundle.js', 'utf8');

// Find start of App component
const startIdx = bundle.indexOf('function App()');
if (startIdx !== -1) {
  console.log('App component found at', startIdx);
  console.log(bundle.slice(startIdx, startIdx + 8000));
} else {
  // Try const App =
  const constIdx = bundle.indexOf('const App =');
  console.log('const App = at', constIdx);
  if (constIdx !== -1) console.log(bundle.slice(constIdx, constIdx + 8000));
}
