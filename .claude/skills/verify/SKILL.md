---
name: verify
description: "Check a change to kelvin.ink by running the built site and trying to break it. Use before shipping any change to what the site shows or does, but not for docs alone."
user-invocable: true
---

Run everything from the repo root.

1. Check: `npm ci && npm run check` (lint and browser tests, the same as CI), then `npm run preview`
2. Find edge cases. Open the site in a browser and try to break your changes: 320px wide, `/` and `/zh/`, switching language twice, an ad link with `?utm_source=a&utm_campaign=b`, an old `/en/#faq` link
3. Say what you ran and what it showed. If it didn't build or start, give the error.
