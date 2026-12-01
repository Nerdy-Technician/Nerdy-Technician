---
title: MailBeacon
description: "A tiny SMTP server for apps that can only shout by email: it routes alerts to Gotify, ntfy, Pushover, Discord, Slack, Telegram, Apprise or any webhook."
---

<section class="store-hero">
  <div>
    <p class="store-eyebrow">
      <img src="/logos/mailbeacon-logo.svg" alt="MailBeacon logo" />
      Notifications
    </p>
    <h1>MailBeacon</h1>
    <p>
      MailBeacon turns email alerts into push notifications. Point any app that
      can only send email at it, and it routes each message to Gotify, ntfy,
      Pushover, Discord, Slack, Telegram, Apprise or a generic webhook, to
      several at once if you like.
    </p>
    <div class="store-actions">
      <a href="https://github.com/Nerdy-Technician/MailBeacon" target="_blank" rel="noopener noreferrer">Open repository</a>
      <a href="/projects/">Back to projects</a>
    </div>
  </div>
  <div class="store-hero-mark" aria-hidden="true">
    <img src="/logos/mailbeacon-logo.svg" alt="MailBeacon logo" />
  </div>
</section>

<div class="store-stats">
  <div>
    <strong>8</strong>
    <span>Destination types</span>
  </div>
  <div>
    <strong>SMTP + Web UI</strong>
    <span>Ports 2525 and 8080</span>
  </div>
  <div>
    <strong>Docker</strong>
    <span>ghcr.io image</span>
  </div>
</div>

## How It Works

<div class="store-steps">
  <article>
    <span>1</span>
    <h3>Receive</h3>
    <p>Apps send mail to MailBeacon's SMTP port. Mail that matches no route is rejected with a 550, so it is never an open relay.</p>
  </article>
  <article>
    <span>2</span>
    <h3>Route</h3>
    <p>Routes match on recipient, sender regex, subject regex or catch-all. The first enabled match wins, and each route can fan out to several destinations.</p>
  </article>
  <article>
    <span>3</span>
    <h3>Notify</h3>
    <p>The subject becomes the title and the body becomes the message, with HTML converted to Markdown, per-route priority and automatic retries.</p>
  </article>
</div>

## Features

- Destinations: Gotify, ntfy, Pushover, Discord, Slack, Telegram, Apprise and generic webhooks.
- A web UI with a route pattern tester, notification preview, test sends, message history with retry, and logs.
- Optional STARTTLS and SMTP AUTH, with an auto-generated certificate.
- OpenID Connect single sign-on alongside a local admin login, plus users, roles and API keys.
- Secrets encrypted with AES-256-GCM and passwords hashed with scrypt.
- Templates, quiet hours and digests, a webhook/send API, backup and export, `/healthz` and `/metrics`.

## Quick Start

```yaml
services:
  mailbeacon:
    image: ghcr.io/nerdy-technician/mailbeacon:latest
    ports:
      - "2525:2525"   # SMTP
      - "8080:8080"   # Web UI
    volumes:
      - ./data:/data
    environment:
      MAILBEACON_SECRET: change-me
      TZ: Europe/London
    restart: unless-stopped
```

Run `docker compose up -d`, open the web UI on port 8080, add a destination and a route, then point your app's SMTP settings at port 2525. The container runs as uid/gid 1000, so `./data` must be writable by that user. The repository README covers every environment variable.

## Useful Links

<div class="store-link-grid">
  <a href="https://github.com/Nerdy-Technician/MailBeacon" target="_blank" rel="noopener noreferrer">
    <span class="store-github-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" role="img">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    </span>
    <span>
      <strong>MailBeacon on GitHub</strong>
      Source, releases, configuration reference, and issues.
    </span>
  </a>
</div>
