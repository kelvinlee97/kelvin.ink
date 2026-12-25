import { readdir } from 'node:fs/promises';

const dir = new URL('./checks/', import.meta.url);
const files = (await readdir(dir)).filter((f) => f.endsWith('.mjs')).sort();
if (!files.length) {
  console.error('No checks found in scripts/checks/');
  process.exit(1);
}

let failed = false;
for (const file of files) {
  const mod = await import(new URL(file, dir));
  try {
    await mod.check();
    console.log(`ok   ${file}`);
  } catch (err) {
    failed = true;
    console.error(`fail ${file}`);
    console.error(err instanceof Error ? err.message : err);
  }
}
if (failed) process.exit(1);
