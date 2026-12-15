import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'panel');
const dst = path.join(root, 'docs');
const checkOnly = process.argv.includes('--check');

async function listFiles(dir, base = dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    if (error && error.code === 'ENOENT') return [];
    throw error;
  }
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listFiles(full, base)));
    } else if (entry.isFile()) {
      files.push(path.relative(base, full).split(path.sep).join('/'));
    }
  }
  return files.sort();
}

async function hashFile(file) {
  const buf = await readFile(file);
  return createHash('sha256').update(buf).digest('hex');
}

async function verify(srcFiles) {
  const dstFiles = await listFiles(dst);
  const srcSet = new Set(srcFiles);
  const dstSet = new Set(dstFiles);
  let drift = false;
  for (const rel of srcFiles) {
    const target = path.join(dst, rel);
    if (!dstSet.has(rel)) {
      console.error('Missing in docs/: ' + rel);
      drift = true;
      continue;
    }
    const [a, b] = await Promise.all([hashFile(path.join(src, rel)), hashFile(target)]);
    if (a !== b) {
      console.error('Hash mismatch: ' + rel + ' panel=' + a.slice(0, 12) + ' docs=' + b.slice(0, 12));
      drift = true;
    }
  }
  for (const rel of dstFiles) {
    if (!srcSet.has(rel)) {
      console.error('Extra in docs/: ' + rel);
      drift = true;
    }
  }
  return drift;
}

if (checkOnly) {
  const srcFiles = await listFiles(src);
  const drift = await verify(srcFiles);
  if (drift) {
    console.error('docs/ is out of sync with panel/. Run: node scripts/sync-web.mjs');
    process.exit(1);
  }
  console.log('OK: docs/ matches panel/ by SHA-256 (' + srcFiles.length + ' files: ' + srcFiles.join(', ') + ')');
} else {
  await rm(dst, { recursive: true, force: true });
  await mkdir(dst, { recursive: true });
  const entries = await readdir(src);
  for (const name of entries) {
    await cp(path.join(src, name), path.join(dst, name), { recursive: true });
  }
  const srcFiles = await listFiles(src);
  const drift = await verify(srcFiles);
  if (drift) {
    console.error('Post-copy verification failed.');
    process.exit(1);
  }
  console.log('Synced panel/ -> docs/ and verified SHA-256 (' + srcFiles.length + ' files: ' + srcFiles.join(', ') + ')');
}
