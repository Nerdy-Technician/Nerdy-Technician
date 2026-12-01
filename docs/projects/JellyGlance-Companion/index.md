---
title: JellyGlance Companion
description: "Native Android companion for JellyGlance: streams, stats, Seerr requests, admin tools, home-screen widgets and notifications in your pocket."
---

<section class="store-hero">
  <div>
    <p class="store-eyebrow">
      <img src="/logos/jellyglance-icon.webp" alt="JellyGlance Companion logo" />
      Android app
    </p>
    <h1>JellyGlance Companion</h1>
    <p>
      A native Android app for <a href="/projects/JellyGlance/">JellyGlance</a>. It puts your Jellyfin server's streams, stats, requests, libraries and health in your pocket, and gives Owner and Admin accounts the admin tools too.
    </p>
    <div class="store-actions">
      <a href="https://github.com/JellyGlance/Companion-App" target="_blank" rel="noopener noreferrer">Open repository</a>
      <a href="/projects/">Back to projects</a>
    </div>
  </div>
  <div class="store-hero-mark" aria-hidden="true">
    <img src="/logos/jellyglance-icon.webp" alt="JellyGlance Companion logo" />
  </div>
</section>

<div class="store-stats">
  <div>
    <strong>Android</strong>
    <span>Kotlin + Jetpack Compose</span>
  </div>
  <div>
    <strong>Widgets</strong>
    <span>Home screen, tile and shortcuts</span>
  </div>
  <div>
    <strong>Self-updating</strong>
    <span>Checked against SHA-256</span>
  </div>
</div>

## Features

- **Home**: health, what's playing, today's numbers, peak hours, disk runway, upcoming releases and pinned widgets, with the last saved data shown when the server is unreachable.
- **Streams**: every session with poster, viewer, device and progress. Send messages, stop a stream with a reason, or pause and resume when Jellyfin is linked.
- **Requests**: discover and search Seerr, request movies and seasons, and approve, decline or retry one or many.
- **Activity**: play history, statistics, timeline, transcodes and recently added, plus title pages with ratings and "Open in Jellyfin app".
- **Admin**: tasks, downloads, webhooks, integrations, backups, Wizarr invites, Jellyfin devices, plugins and scheduled tasks.
- **Android extras**: home-screen widgets, a Quick Settings tile, actionable notifications, "Share to JellyGlance", app lock, tablet layout, all 55 JellyGlance themes and Material You.

## Install

Download `JellyGlance-Companion-vX.Y.Z.apk` from the [releases page](https://github.com/JellyGlance/Companion-App/releases), open it on your phone and allow installing from that source, then sign in with your JellyGlance account (password or Jellyfin Quick Connect). After that the app keeps itself up to date: it checks for a new release daily, downloads it, and checks it against the release's `.sha256` before handing it to Android's installer.


## Useful Links

<div class="store-link-grid">
  <a href="https://github.com/JellyGlance/Companion-App" target="_blank" rel="noopener noreferrer">
    <span class="store-github-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" role="img">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    </span>
    <span>
      <strong>Companion App on GitHub</strong>
      Source, APK releases, build steps, and issues.
    </span>
  </a>
  <a href="https://jellyglance.com/" target="_blank" rel="noopener noreferrer">
    <span class="store-github-icon" aria-hidden="true">↗</span>
    <span>
      <strong>JellyGlance</strong>
      The server the app connects to.
    </span>
  </a>
</div>
