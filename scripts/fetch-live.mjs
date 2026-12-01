#!/usr/bin/env node
// Refreshes docs/.vitepress/theme/live.json from the public GitHub API before each build.
// Covers every project in projects.json: stars, forks, last push, latest release, and an
// HTTP check of any public live site. If GitHub can't be reached, the existing live.json
// is kept so the build never fails because of this step.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { GH_USER, summarise, fromList, repoPath, httpsUrl, clean } from '../docs/.vitepress/theme/liveCompute.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const themeDir = join(root, 'docs/.vitepress/theme')
const outFile = join(themeDir, 'live.json')
const projects = JSON.parse(await readFile(join(themeDir, 'projects.json'), 'utf8'))
const previous = JSON.parse(await readFile(outFile, 'utf8').catch(() => '{}'))

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'nerdytech.dev-build' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`GitHub ${path} -> HTTP ${res.status}`)
  return res.json()
}

async function ghAll(path) {
  const out = []
  for (let page = 1; page <= 10; page++) {
    const batch = await gh(`${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`)
    if (!batch?.length) break
    out.push(...batch)
    if (batch.length < 100) break
  }
  return out
}

// Only https URLs from projects.json are checked; anything else is skipped.
async function check(value) {
  const url = httpsUrl(value)
  if (!url) return undefined
  try {
    const res = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(10000) })
    return { url, status: res.status, ok: res.ok }
  } catch {
    return { url, status: 0, ok: false }
  }
}

try {
  const [user, ownRepos, events] = await Promise.all([
    gh(`/users/${GH_USER}`),
    ghAll(`/users/${GH_USER}/repos?type=owner`),
    gh(`/users/${GH_USER}/events/public?per_page=100`).catch(() => null)
  ])

  const projectRepos = {}
  const releases = {}
  await Promise.all(projects.map(async (p) => {
    const path = repoPath(p.github)
    if (!path) return
    // Use the owner's repo list when possible; fetch directly for repos under another org.
    const repo = fromList(ownRepos, p.github) || (await gh(`/repos/${path}`))
    if (!repo) return
    projectRepos[p.name] = repo
    const rel = await gh(`/repos/${repoPath(repo.full_name) || path}/releases/latest`).catch(() => null)
    if (rel?.tag_name) releases[p.name] = { tag: rel.tag_name, date: rel.published_at, url: rel.html_url }
  }))

  const health = {}
  await Promise.all(projects.filter((p) => p.live).map(async (p) => { const h = await check(p.live); if (h) health[p.name] = h }))

  const now = new Date()
  const s = summarise(user, ownRepos, projects, projectRepos, events, now.getTime())
  const live = clean({
    asOf: now.toISOString(),
    source: 'api.github.com (public endpoints)',
    ...s,
    pushEvents30: s.pushEvents30 ?? previous.pushEvents30,
    releases,
    // kept for older components
    jellyglanceRelease: releases.JellyGlance || previous.jellyglanceRelease,
    health
  })
  await writeFile(outFile, JSON.stringify(live, null, 1) + '\n')
  console.log(`live.json updated: ${live.publicRepos} repos, ${live.stars} stars, ${Object.keys(live.repos).length} projects, ${Object.keys(releases).length} releases`)
} catch (err) {
  console.warn(`live.json not refreshed (${err.message}); keeping the previous copy from ${previous.asOf || 'unknown date'}.`)
}
