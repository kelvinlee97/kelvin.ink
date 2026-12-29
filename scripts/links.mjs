// 检查构建页面里的外链。外站可能限流或拦机器人，所以只警告，不让 CI 失败。
import { readFileSync } from 'node:fs';

const urls = new Set();
for (const page of ['dist/index.html', 'dist/zh/index.html']) {
  for (const [, url] of readFileSync(page, 'utf8').matchAll(/<a\b[^>]*\bhref="(https?:\/\/[^"]+)"/g)) urls.add(url);
}
for (const url of urls) {
  let status;
  try {
    status = (await fetch(url, { signal: AbortSignal.timeout(15000) })).status;
  } catch (error) {
    status = error.cause?.code ?? error.name;
  }
  console.log(status === 200 ? `ok ${url}` : `::warning::外链异常 ${status} ${url}`);
}
