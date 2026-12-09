// Regenera, a partir de index.html:
//   1) el bloque de iconos (solo los de lucide que usa la app), dentro de index.html
//   2) ../styles.css con Tailwind (solo las clases que usa la app, minificado)
// Uso:  cd tools && npm install && npm run build
import { readFileSync, writeFileSync, writeFileSync as w } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const indexPath = path.join(here, '..', 'index.html');
const require = createRequire(import.meta.url);
const lucide = require('lucide');

// 1) Iconos: cualquier 'Nombre' o "Nombre" del código que sea un icono de lucide
let html = readFileSync(indexPath, 'utf8');
const start = '/*ICONS*/', end = '/*/ICONS*/';
const before = html.slice(0, html.indexOf(start) + start.length);
const after = html.slice(html.indexOf(end));
const code = before + after;
const names = [...new Set([...code.matchAll(/['"]([A-Z][A-Za-z0-9]+)['"]/g)].map((m) => m[1]))]
  .filter((n) => Array.isArray(lucide[n])).sort();
const icons = Object.fromEntries(names.map((n) => {
  const node = lucide[n];
  const children = node[0] === 'svg' ? node[2] : node;
  return [n, children.map(([tag, attrs]) => [tag, attrs])];
}));
html = before + JSON.stringify(icons) + after;
writeFileSync(indexPath, html);
console.log(`Iconos: ${names.length} (${names.join(', ')})`);

// 2) Estilos
const cli = path.join(here, 'node_modules', '.bin', 'tailwindcss');
const input = path.join(here, 'input.css');
w(input, '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
execFileSync(cli, ['-c', path.join(here, 'tailwind.config.cjs'), '-i', input, '-o', path.join(here, '..', 'styles.css'), '--minify'], { stdio: 'inherit' });
