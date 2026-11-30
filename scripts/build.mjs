import { cp, mkdir, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await Promise.all([
  cp('src/tokens.css', 'dist/tokens.css'),
  cp('src/tailwind-preset.js', 'dist/tailwind-preset.js'),
]);
