import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'panel');
const dst = path.join(root, 'docs');

await rm(dst, { recursive: true, force: true });
await mkdir(dst, { recursive: true });

const entries = await readdir(src);
for (const name of entries) {
  await cp(path.join(src, name), path.join(dst, name), { recursive: true });
}

console.log('Synced panel/ -> docs/ (' + entries.sort().join(', ') + ')');
