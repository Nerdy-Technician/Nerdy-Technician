---
title: SnippyCode
description: Private, self-hosted snippet management with Monaco editing, search, version history, AI assistance, GitHub sync, roles, and raw links.
---

<section class="store-hero">
  <div>
    <p class="store-eyebrow">
      <img src="/logos/snippycode.png" alt="SnippyCode logo" />
      Snippet library
    </p>
    <h1>SnippyCode</h1>
    <p>
      SnippyCode is a private, self-hosted snippet manager for commands,
      scripts, docs, raw install links, and team workflows. It pairs a
      Monaco-based editor with GitHub sync, so a small team can share code
      without making it public.
    </p>
    <div class="store-actions">
      <a href="https://github.com/Nerdy-Technician/SnippyCode" target="_blank" rel="noopener noreferrer">Open repository</a>
      <a href="/projects/">Back to projects</a>
    </div>
  </div>
  <div class="store-hero-mark" aria-hidden="true">
    <img src="/logos/snippycode.png" alt="SnippyCode logo" />
  </div>
</section>

<div class="store-stats">
  <div>
    <strong>Self-hosted</strong>
    <span>Docker Compose + PostgreSQL</span>
  </div>
  <div>
    <strong>4 roles</strong>
    <span>Viewer, Editor, Admin, Owner</span>
  </div>
  <div>
    <strong>Monaco</strong>
    <span>Editor with history and diffs</span>
  </div>
</div>

## Features

- First-run owner setup, local accounts with roles, MFA, and optional OIDC login.
- Monaco editor with language detection, formatting, a command palette, and Markdown doc preview.
- Collections, language and tag filters, and search across titles, docs, and code.
- Version history with visual diffs and restore.
- Per-snippet raw tokens, optional public share pages, and raw links for `curl` installs.
- Optional server-side runs for bash, Python, and Node snippets, off by default.
- A `snippycode` CLI for listing, searching, and fetching snippets.
- AI assist: admins can connect Codex and Claude Code accounts to draft snippet code, docs, and tags.
- Admin tools: user management, GitHub sync, JSON import/export, Snippet Box migration, audit logs, and secret warnings before saving or syncing.

## Quick Start

```bash
cp .env.example .env   # set SESSION_SECRET and POSTGRES_PASSWORD
docker compose up -d
```

Open `http://localhost:5000` and complete the first-run owner wizard. For production, put a reverse proxy in front of port 5000. The README also covers running the released GHCR image and building locally.

## Useful Links

<div class="store-link-grid">
  <a href="https://github.com/Nerdy-Technician/SnippyCode" target="_blank" rel="noopener noreferrer">
    <span class="store-github-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" role="img">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    </span>
    <span>
      <strong>SnippyCode on GitHub</strong>
      Source, releases, setup guide, and issues.
    </span>
  </a>
</div>
