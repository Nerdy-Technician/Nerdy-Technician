---
title: OpenDeck Uptime Kuma
description: "Uptime Kuma monitor status on OpenDeck and Stream Deck keys, read-only through an API key and the /metrics endpoint."
---

<section class="store-hero">
  <div>
    <p class="store-eyebrow">
      <img src="/logos/opendeck-uptime-kuma.svg" alt="OpenDeck Uptime Kuma logo" />
      Stream Deck plugin
    </p>
    <h1>OpenDeck Uptime Kuma</h1>
    <p>
      An OpenDeck and Stream Deck plugin that shows <a href="https://github.com/louislam/uptime-kuma" target="_blank" rel="noopener noreferrer">Uptime Kuma</a> monitor status on your keys. It reads the Prometheus <code>/metrics</code> endpoint with an API key, so it can never change anything.
    </p>
    <div class="store-actions">
      <a href="https://github.com/Nerdy-Technician/opendeck-uptime-kuma" target="_blank" rel="noopener noreferrer">Open repository</a>
      <a href="/projects/">Back to projects</a>
    </div>
  </div>
  <div class="store-hero-mark" aria-hidden="true">
    <img src="/logos/opendeck-uptime-kuma.svg" alt="OpenDeck Uptime Kuma logo" />
  </div>
</section>

<div class="store-stats">
  <div>
    <strong>2</strong>
    <span>Key types: Monitor and Summary</span>
  </div>
  <div>
    <strong>Read-only</strong>
    <span>API key on /metrics</span>
  </div>
  <div>
    <strong>Zero deps</strong>
    <span>Node 14 or newer</span>
  </div>
</div>

## Features

- **Monitor** key: one monitor's name and status (up, down, pending, maintenance or N/A), plus ping when up.
- **Summary** key: "ALL UP 12/12" or "3 DOWN of 12", with an optional name filter such as `proxmox, nas`.
- A heartbeat strip of the last 16 polls along the bottom of each key, and an optional flash when a monitor goes down.
- Press to open the Kuma dashboard, refresh, or cycle through status, ping and TLS certificate days.
- Clear error states (AUTH, OFFLINE, URL, TLS, TIMEOUT). A failed poll never shows green.

## Install

```bash
unzip dev.nerdytech.uptimekuma.sdPlugin.zip -d ~/.config/opendeck/plugins/
```

Download the zip from the [releases page](https://github.com/Nerdy-Technician/opendeck-uptime-kuma/releases) and restart OpenDeck. In Uptime Kuma, create a key under **Settings → API Keys**, then drag a **Monitor** or **Summary** key onto the deck, enter your Kuma URL and the API key, and click **Test connection**.

This is an early release, tested against a mock Uptime Kuma, so reports from real setups are welcome.


## Useful Links

<div class="store-link-grid">
  <a href="https://github.com/Nerdy-Technician/opendeck-uptime-kuma" target="_blank" rel="noopener noreferrer">
    <span class="store-github-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" role="img">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    </span>
    <span>
      <strong>OpenDeck Uptime Kuma on GitHub</strong>
      Source, releases, limitations, and issues.
    </span>
  </a>
</div>
