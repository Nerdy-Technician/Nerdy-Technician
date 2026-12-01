// Shared maths for live GitHub stats. Used by the build-time fetch script
// (scripts/fetch-live.mjs) and by the in-browser refresh (useLive.ts), so the
// two always agree on what each number means.

export const GH_USER = 'Nerdy-Technician'
export const DAY = 24 * 60 * 60 * 1000

const lc = (s) => (s || '').toLowerCase()

// Everything below treats projects.json and GitHub API responses as untrusted input:
// repo names are checked and encoded before going into a URL, and anything written to
// live.json (or shown on the site) is reduced to the expected fields and types.
const REPO_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})\/[A-Za-z0-9._-]{1,100}$/

/** "owner/repo" encoded for an API path, or null if it doesn't look like a GitHub repo name. */
export function repoPath(fullName) {
  if (typeof fullName !== 'string' || !REPO_RE.test(fullName)) return null
  const [owner, repo] = fullName.split('/')
  return `${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`
}

/** The URL if it is https (and on one of `hosts`, when given), otherwise undefined. */
export function httpsUrl(value, hosts) {
  try {
    const u = new URL(value)
    if (u.protocol !== 'https:' || u.username || u.password) return undefined
    if (hosts && !hosts.includes(u.hostname)) return undefined
    return u.href
  } catch {
    return undefined
  }
}

const num = (v) => (Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0)
const str = (v, max = 200) => (typeof v === 'string' ? v.slice(0, max) : undefined)
const date = (v) => (typeof v === 'string' && v.length <= 40 && !Number.isNaN(Date.parse(v)) ? v : undefined)
const ghUrl = (v) => httpsUrl(v, ['github.com'])
const release = (r) => (r && str(r.tag, 60) ? { tag: str(r.tag, 60), date: date(r.date), url: ghUrl(r.url) } : undefined)
const pick = (obj, fn) => Object.fromEntries(Object.entries(obj && typeof obj === 'object' ? obj : {}).map(([k, v]) => [str(k, 80), fn(v)]).filter(([k, v]) => k && v))

/** Shape live stats into exactly what the site uses, with checked types and URLs. */
export function clean(d) {
  return {
    asOf: date(d.asOf),
    source: str(d.source, 60),
    publicRepos: num(d.publicRepos),
    ownedRepos: num(d.ownedRepos),
    externalRepos: (Array.isArray(d.externalRepos) ? d.externalRepos : []).filter((n) => repoPath(n)),
    stars: num(d.stars),
    starsOwned: num(d.starsOwned),
    pushEvents30: d.pushEvents30 == null ? undefined : num(d.pushEvents30),
    lastPush: date(d.lastPush),
    repos: pick(d.repos, (r) => r && { stars: num(r.stars), forks: num(r.forks), pushed: date(r.pushed), url: ghUrl(r.url), fullName: repoPath(r.fullName) ? r.fullName : undefined, language: str(r.language, 40), description: str(r.description, 300) }),
    releases: pick(d.releases, release),
    jellyglanceRelease: release(d.jellyglanceRelease),
    health: pick(d.health, (h) => h && httpsUrl(h.url) && { url: httpsUrl(h.url), status: num(h.status), ok: h.ok === true })
  }
}

/** Totals across every non-fork repo the user owns, plus project repos that live under another org (e.g. JellyGlance/Server). */
export function summarise(user, ownRepos, projects, projectRepos, events, now = Date.now()) {
  const owned = ownRepos.filter((r) => !r.fork && !r.private)
  const ownedNames = new Set(owned.map((r) => lc(r.full_name)))
  const external = Object.values(projectRepos).filter((r) => r && !ownedNames.has(lc(r.full_name)))
  const seen = new Set()
  const externalUnique = external.filter((r) => (seen.has(lc(r.full_name)) ? false : (seen.add(lc(r.full_name)), true)))
  const starsOwned = owned.reduce((n, r) => n + (r.stargazers_count || 0), 0)
  const starsExternal = externalUnique.reduce((n, r) => n + (r.stargazers_count || 0), 0)
  const repos = {}
  for (const p of projects) {
    const r = projectRepos[p.name]
    if (r) repos[p.name] = { stars: r.stargazers_count, forks: r.forks_count, pushed: r.pushed_at, url: r.html_url, fullName: r.full_name, language: r.language, description: r.description }
  }
  return {
    publicRepos: user?.public_repos ?? owned.length,
    ownedRepos: owned.length,
    externalRepos: externalUnique.map((r) => r.full_name),
    stars: starsOwned + starsExternal,
    starsOwned,
    pushEvents30: events ? events.filter((e) => e.type === 'PushEvent' && now - Date.parse(e.created_at) < 30 * DAY).length : undefined,
    lastPush: owned.map((r) => r.pushed_at).sort().pop(),
    repos
  }
}

/** Find a project's repo in the owner's repo list (case-insensitive), so we only fetch the ones that live elsewhere. */
export function fromList(list, fullName) {
  return fullName ? list.find((r) => lc(r.full_name) === lc(fullName)) : undefined
}
