// Copies the single-file game (index.html in the project root) into www/,
// which is the folder Capacitor packages into the Android / iOS app.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = path.join(root, 'index.html');
const outDir = path.join(root, 'www');

fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(src, path.join(outDir, 'index.html'));
console.log('Copied index.html -> www/index.html (' + fs.statSync(src).size + ' bytes)');
