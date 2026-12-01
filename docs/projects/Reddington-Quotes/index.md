---
title: Reddington Quotes
description: "A static JSON API of Raymond Reddington quotes from The Blacklist, browsable by season and episode and fetchable with curl."
---

<section class="store-hero">
  <div>
    <p class="store-eyebrow">
      <img src="/logos/reddington-quotes.svg" alt="Reddington Quotes logo" />
      Static API
    </p>
    <h1>Reddington Quotes</h1>
    <p>
      A static "API" of Raymond Reddington quotes from <em>The Blacklist</em>. Browse them by season and episode in a small web UI, or fetch them as plain JSON with <code>curl</code>, <code>wget</code> or <code>jq</code>. No backend: every endpoint is a flat file generated at build time and served by GitHub Pages.
    </p>
    <div class="store-actions">
      <a href="https://nerdy-technician.github.io/Reddington-Quotes/" target="_blank" rel="noopener noreferrer">Open live site</a>
      <a href="https://github.com/Nerdy-Technician/Reddington-Quotes" target="_blank" rel="noopener noreferrer">Open repository</a>
      <a href="/projects/">Back to projects</a>
    </div>
  </div>
  <div class="store-hero-mark" aria-hidden="true">
    <img src="/logos/reddington-quotes.svg" alt="Reddington Quotes logo" />
  </div>
</section>

<div class="store-stats">
  <div>
    <strong>Static</strong>
    <span>Plain JSON files</span>
  </div>
  <div>
    <strong>Zero deps</strong>
    <span>Pure Node.js build</span>
  </div>
  <div>
    <strong>GitHub Pages</strong>
    <span>No server to run</span>
  </div>
</div>

## Features

- Browse quotes by season and episode in the web UI, with search.
- JSON endpoints for every quote, season and episode, plus a metadata file.
- A random-quote helper (`npm run quote`) for a fresh pick on every run.
- Deploys straight to GitHub Pages, by hand or with the included Actions workflow.

## Quick Start

```bash
node scripts/build.js
npm run serve
curl -s http://localhost:5000/api/season/2/episode/1.json | jq
```

The build regenerates `docs/`, which holds the site and the API under `docs/api/`. The live site serves the same API from GitHub Pages.


## Useful Links

<div class="store-link-grid">
  <a href="https://nerdy-technician.github.io/Reddington-Quotes/" target="_blank" rel="noopener noreferrer">
    <span class="store-github-icon" aria-hidden="true">↗</span>
    <span>
      <strong>Live site</strong>
      Browse the quotes and API on GitHub Pages.
    </span>
  </a>
  <a href="https://github.com/Nerdy-Technician/Reddington-Quotes" target="_blank" rel="noopener noreferrer">
    <span class="store-github-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" role="img">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    </span>
    <span>
      <strong>Reddington Quotes on GitHub</strong>
      Source, quote data, and build scripts.
    </span>
  </a>
</div>
