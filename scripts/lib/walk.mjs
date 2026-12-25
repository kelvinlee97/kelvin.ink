import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const SKIP = new Set(['node_modules', 'dist', '.git', '.astro']);

export async function walk(dir, files = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (err) {
    if (err && err.code === 'ENOENT') return files;
    throw err;
  }
  for (const entry of entries) {
    if (SKIP.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path, files);
    else files.push(path);
  }
  return files;
}

export async function readText(path) {
  return readFile(path, 'utf8');
}

export async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}
