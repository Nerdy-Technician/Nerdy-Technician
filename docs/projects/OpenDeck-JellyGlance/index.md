---
title: OpenDeck JellyGlance
description: "Live JellyGlance widgets on OpenDeck and Stream Deck keys: now playing, library, downloads, requests, health and 36 key types in all."
---

<section class="store-hero">
  <div>
    <p class="store-eyebrow">
      <img src="/logos/jellyglance-icon.webp" alt="OpenDeck JellyGlance logo" />
      Stream Deck plugin
    </p>
    <h1>OpenDeck JellyGlance</h1>
    <p>
      An OpenDeck and Stream Deck plugin that shows live <a href="/projects/JellyGlance/">JellyGlance</a> widgets on your keys: now playing, playback stats, library size, downloads, requests, calendar, health and more.
    </p>
    <div class="store-actions">
      <a href="https://github.com/JellyGlance/OpenDeck-JellyGlance" target="_blank" rel="noopener noreferrer">Open repository</a>
      <a href="/projects/">Back to projects</a>
    </div>
  </div>
  <div class="store-hero-mark" aria-hidden="true">
    <img src="/logos/jellyglance-icon.webp" alt="OpenDeck JellyGlance logo" />
  </div>
</section>

<div class="store-stats">
  <div>
    <strong>36</strong>
    <span>Key types</span>
  </div>
  <div>
    <strong>Zero deps</strong>
    <span>Node 20 or newer</span>
  </div>
  <div>
    <strong>API key</strong>
    <span>Read-only, or write for Stop Stream</span>
  </div>
</div>

## Features

- Keys drawn by the plugin: category colour, icon, big value, caption, page counter and a trend strip.
- Press to cycle through every value and list item in a widget; hold to open JellyGlance.
- Per-key warn and alert thresholds, flash on alert, custom label and unit, and a pinned field.
- A **Custom** key that can read any `/api/widgets/*` route.
- **Stop Stream**: press to pick a stream, hold for 1.2 s to stop it (needs a widgets-write or full API key).

## Install

1. Download `dev.nerdytech.jellyglance.sdPlugin.zip` from the [releases page](https://github.com/JellyGlance/OpenDeck-JellyGlance/releases) and unzip it into your OpenDeck plugins folder (on Linux, `~/.config/opendeck/plugins/`).
2. Restart OpenDeck and drag a **JellyGlance** key onto the deck.
3. In the key settings, enter your JellyGlance URL and an API key from **Settings > API keys** in JellyGlance.


## Useful Links

<div class="store-link-grid">
  <a href="https://github.com/JellyGlance/OpenDeck-JellyGlance" target="_blank" rel="noopener noreferrer">
    <span class="store-github-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" role="img">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    </span>
    <span>
      <strong>OpenDeck JellyGlance on GitHub</strong>
      Source, releases, the full key list, and issues.
    </span>
  </a>
  <a href="https://jellyglance.com/" target="_blank" rel="noopener noreferrer">
    <span class="store-github-icon" aria-hidden="true">↗</span>
    <span>
      <strong>JellyGlance</strong>
      The dashboard the keys read from.
    </span>
  </a>
</div>
