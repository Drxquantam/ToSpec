import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'docs', 'index.html'), 'utf8');
const engine = html.match(/<script id="engine">\n([\s\S]*?)<\/script>/)[1];
fs.writeFileSync(path.join(root, 'extension', 'lib', 'engine.js'), engine);
fs.copyFileSync(path.join(root, 'docs', 'presets.json'), path.join(root, 'extension', 'presets.json'));
console.log('extension/lib/engine.js and extension/presets.json updated from docs/');
